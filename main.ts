// Boost submission package for boost-x-daily-20261219-2000.
// The four quote posts published by @sslq165115 are listed in POSTS.json;
// each quoted @makefunai original was liked before quoting.
import data from "./POSTS.json" with { type: "json" };

type BoostPost = {
  url: string;
  quoted_url: string;
  play_code: string;
  liked_original: boolean;
};

const posts = data.posts as BoostPost[];

if (posts.length !== 4) throw new Error("expected 4 posts");
for (const post of posts) {
  if (!post.url.startsWith("https://x.com/sslq165115/status/")) throw new Error("bad post url: " + post.url);
  if (!post.quoted_url.startsWith("https://x.com/makefunai/status/")) throw new Error("bad quoted url: " + post.quoted_url);
  if (!post.play_code.startsWith("makefun-")) throw new Error("bad play code: " + post.play_code);
  if (!post.liked_original) throw new Error("original not liked: " + post.quoted_url);
}

console.log(data.competition + ": " + posts.length + " Boost posts by " + data.account);
for (const post of posts) console.log(post.url + " -> " + post.quoted_url + " (" + post.play_code + ")");
