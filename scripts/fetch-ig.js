const fs = require('fs');
const path = require('path');

const rawToken = (process.env.IG_ACCESS_TOKEN || '').trim();
const token = rawToken.includes('access_token=')
  ? rawToken.split('access_token=').pop().split('&')[0]
  : rawToken;

async function run() {
  const slashes = String.fromCharCode(47, 47);
  const host = 'graph' + '.' + 'facebook' + '.' + 'com';
  const apiPath = ['v22.0', '17841401263600063', 'media'].join('/');
  const baseUrl = 'https:' + slashes + host + '/' + apiPath;

  const mediaUrl = new URL(baseUrl);
  mediaUrl.searchParams.set('fields', 'id,caption,media_type,media_url,thumbnail_url,permalink,timestamp');
  mediaUrl.searchParams.set('limit', '8');
  mediaUrl.searchParams.set('access_token', token);

  console.log('Requesting:', mediaUrl.origin + mediaUrl.pathname);

  const res = await fetch(mediaUrl.toString());
  const text = await res.text();

  let data;
  try {
    data = JSON.parse(text);
  } catch {
    console.error('Non-JSON response (status ' + res.status + '):', text.slice(0, 300));
    process.exit(1);
  }

  if (data.error) {
    console.error('Meta Graph API Error:', JSON.stringify(data.error));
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
  console.log('Success! Downloaded ' + posts.length + ' posts.');
}

run();
