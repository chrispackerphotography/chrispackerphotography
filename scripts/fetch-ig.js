const fs = require('fs');
const path = require('path');

const rawToken = (process.env.IG_ACCESS_TOKEN || '').trim();
const token = rawToken.includes('access_token=')
  ? rawToken.split('access_token=').pop().split('&')[0]
  : rawToken;

async function fetchJson(url) {
  const res = await fetch(url);
  const text = await res.text();
  try {
    return JSON.parse(text);
  } catch {
    console.error('Expected JSON from Meta API, got non-JSON response (status ' + res.status + '):', text.slice(0, 300));
    process.exit(1);
  }
}

async function run() {
  // 1. Find the Instagram Business/Creator Account ID linked to this Unified Login token
  const accountsUrl = new URL('https://facebook.com');
  accountsUrl.searchParams.set('fields', 'instagram_business_account');
  accountsUrl.searchParams.set('access_token', token);

  const accountsData = await fetchJson(accountsUrl.toString());
  if (accountsData.error) {
    console.error('Meta Accounts Error:', JSON.stringify(accountsData.error));
    process.exit(1);
  }

  const pageWithIg = (accountsData.data || []).find(p => p.instagram_business_account && p.instagram_business_account.id);
  if (!pageWithIg) {
    console.error('No linked instagram_business_account found. Response:', JSON.stringify(accountsData));
    process.exit(1);
  }

  const igUserId = pageWithIg.instagram_business_account.id;

  // 2. Fetch latest 8 posts for the 4x2 grid
  const fields = 'id,caption,media_type,media_url,thumbnail_url,permalink,timestamp';
  const mediaUrl = new URL('https://facebook.com' + igUserId + '/media');
  mediaUrl.searchParams.set('fields', fields);
  mediaUrl.searchParams.set('limit', '8');
  mediaUrl.searchParams.set('access_token', token);

  const data = await fetchJson(mediaUrl.toString());
  if (data.error) {
    console.error('Instagram Media Error:', JSON.stringify(data.error));
    process.exit(1);
  }

  const imgDir = path.join(__dirname, '../images/instagram');
  const dataDir = path.join(__dirname, '../data');
  fs.mkdirSync(imgDir, { recursive: true });
  fs.mkdirSync(dataDir, { recursive: true });

  for (const file of fs.readdirSync(imgDir)) {
    fs.unlinkSync(path.join(imgDir, file));
  }

  // 3. Download images locally so links never expire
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
  console.log('Downloaded ' + posts.length + ' posts for IG account ' + igUserId + '.');
}

run();
