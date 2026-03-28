import getAllPosts,{getpostlength} from './postteller.js';

const posts = getAllPosts();
console.log(posts);
console.log(`Total number of posts: ${getpostlength()}`);