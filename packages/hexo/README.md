# hexo-tag-automatio

A Hexo tag from [Automatio](https://automatio.ai). It reads a web page at build time and puts its main text into your post.

```sh
npm install hexo-tag-automatio
```

```markdown
{% automatio_page https://example.com %}
```

## Key

Make a key at https://automatio.ai/integrations?tab=api-keys and set it as `AUTOMATIO_API_KEY` in the environment of the build. Free to start: 1,000 credits, no card. A page read or a search costs 1 credit on each build.

The key is used on the build machine only. It is not written into the built site.

The text of a page belongs to its owner. Publish only text you have the right to publish.
