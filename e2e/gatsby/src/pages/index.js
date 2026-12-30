import * as React from "react";
import { graphql } from "gatsby";

export default function Home({ data }) {
  return (
    <main>
      {data.allAutomatioPage.nodes.map((n) => (<article key={n.url}><h1>{n.title}</h1><pre>{n.markdown}</pre></article>))}
      <ul>{data.allAutomatioResult.nodes.map((n) => (<li key={n.url}><a href={n.url}>{n.title}</a></li>))}</ul>
    </main>
  );
}

export const query = graphql`
  query {
    allAutomatioPage { nodes { url title markdown } }
    allAutomatioResult { nodes { url title } }
  }
`;
