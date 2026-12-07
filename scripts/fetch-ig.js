const fs = require('fs');
const path = require('path');

const token = process.env.IG_ACCESS_TOKEN;

async function run() {
  const fields = 'id,caption,media_type,media_url,thumbnail_url,permalink,timestamp';
  const url = 'https://instagram.com' + fields + '&limit=8&access_token=' + token;

  const res = await fetch(url);
  const data = await res.json();

  if (data.error) {
    console.error('Instagram API Error:', data.error);
    process.exit(1);
  }

  const imgDir = path.join(__dirname, '../images/instagram');
  const dataDir = path.join(__dirname, '../data');
  fs.mkdirSync(imgDir, { recursive: true });
  fs.mkdirSync(dataDir, { recursive: true });

  for (const file of fs.readdirSync(imgDir)) {
    fs.unlinkSync(path.join(imgDir, file));
  }

  const posts = [];
  for (const post of data.data) {
    const remoteUrl = post.media_type === 'VIDEO' ? post.thumbnail_url : post.media_url;
    if (!remoteUrl) continue;

    const filename = post.id + '.jpg';
    const imgRes = await fetch(remoteUrl);
    const buffer = Buffer.from(await imgRes.arrayBuffer());
    fs.writeFileSync(path.join(imgDir, filename), buffer);

    posts.push({
      id: post.id,
      caption: post.caption || '',
      image: 'images/instagram/' + filename,
      permalink: post.permalink,
      isVideo: post.media_type === 'VIDEO'
    });
  }

  fs.writeFileSync(path.join(dataDir, 'instagram.json'), JSON.stringify(posts, null, 2));
  console.log('Downloaded ' + posts.length + ' posts.');

  const refreshUrl = 'https://instagram.com' + token;
  const refreshRes = await fetch(refreshUrl);
  const refreshData = await refreshRes.json();
  if (refreshData.access_token) {
    console.log('Token verified/refreshed successfully.');
  }
}

run();
