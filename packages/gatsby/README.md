# gatsby-source-automatio

A Gatsby source plugin from [Automatio](https://automatio.ai). At build time it reads web pages as Markdown, and searches the web, and makes GraphQL nodes of the results.

## Install

```sh
npm install gatsby-source-automatio
```

## How to use

```js
// gatsby-config.js
module.exports = {
  plugins: [
    {
      resolve: "gatsby-source-automatio",
      options: { urls: ["https://example.com"], queries: ["static site generators"] },
    },
  ],
};
```

## When do I use this plugin?

When a page of your site needs the text of another page, or a list of search results, as data at build time.

## Options

| Option | Meaning |
|---|---|
| `urls` | Addresses of pages to read |
| `queries` | Web searches to run |
| `apiKey` | Default: the environment variable `AUTOMATIO_API_KEY` |

## How to query for data

```graphql
{
  allAutomatioPage { nodes { url title markdown } }
  allAutomatioResult { nodes { query position title url description } }
}
```

## Key

Make a key at https://automatio.ai/integrations?tab=api-keys and set it as `AUTOMATIO_API_KEY` in the environment of the build. Free to start: 1,000 credits, no card. A page read or a search costs 1 credit on each build.

The key is used on the build machine only. It is not written into the built site.

The text of a page belongs to its owner. Publish only text you have the right to publish.
