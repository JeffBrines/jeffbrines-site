import test from 'node:test';
import assert from 'node:assert/strict';
import {articleMarkdown,jsonLd,markdownLabel,markdownResponse} from '../lib/agent-content.mjs';

const post={title:'A [test]',path:'/writing/example/',date:'2026-10-26T00:00:00Z',source:'manual',sourceUrl:'https://jeffbrines.com/writing/example/',html:'<h2>A section</h2><p>First &amp; second.</p><p><a href="/about/">About</a> <a href="../other/">Other</a></p><img src="/media/test.jpg" alt="Chart"/><pre><code>const x = 1;</code></pre><table><tr><th>Year</th><th>Revenue</th></tr><tr><td>2026</td><td>10</td></tr></table><p>Last paragraph.</p>'};
test('Markdown retains full text, structure, images, code, table relationships and absolute links',()=>{
 const text=articleMarkdown(post);
 for(const expected of ['## A section','First & second.','https://jeffbrines.com/about/','https://jeffbrines.com/writing/other/','![Chart](https://jeffbrines.com/media/test.jpg)','```','<table>','<th>Revenue</th>','Last paragraph.'])assert.ok(text.includes(expected),expected);
 assert.ok(text.includes('Published directly on jeffbrines.com'));
 assert.ok(text.includes('Canonical URL: https://jeffbrines.com/writing/example/'));
});
test('Markdown does not execute or expose script/style content or unsafe URLs',()=>{
 const text=articleMarkdown({...post,html:'<script>privateScript()</script><style>privateStyle</style><p onclick="secret()">Public</p><a href="javascript:alert(1)">Link</a>'});
 assert.ok(text.includes('Public'));
 assert.doesNotMatch(text,/privateScript|privateStyle|javascript:|onclick|secret/);
});
test('Source and byline distinguish syndicated writing from the newswire',()=>{
 const syndicated=articleMarkdown({...post,source:'substack',sourceUrl:'https://jeffbrines.substack.com/p/example'});
 assert.match(syndicated,/Author: Jeff Brines/);assert.match(syndicated,/Also published on Substack/);assert.match(syndicated,/Original source URL: https:\/\/jeffbrines.substack.com\/p\/example/);
 const wire=articleMarkdown(post,{newswire:true});assert.match(wire,/Author: Outdoor Pulse/);assert.doesNotMatch(wire,/Author: Jeff Brines|Original source URL/);
});
test('Structured data cannot break out of its script element',()=>{
 const value={title:'</script><script>alert(1)</script>'};const encoded=jsonLd(value);
 assert.ok(!encoded.includes('<'));assert.deepEqual(JSON.parse(encoded),value);
});
test('Markdown responses advertise canonical HTML and agent guide',()=>{
 const response=markdownResponse('body','https://jeffbrines.com/writing/example/');
 assert.equal(response.headers.get('content-type'),'text/markdown; charset=utf-8');
 assert.match(response.headers.get('link'),/rel="canonical"/);assert.match(response.headers.get('link'),/llms.txt.*rel="describedby"/);
 assert.equal(markdownLabel('[x]\nnext'),'\\[x\\] next');
});
