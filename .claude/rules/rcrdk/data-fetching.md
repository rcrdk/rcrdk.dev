---
paths:
  - '**/*.{ts,tsx,js,jsx}'
---

# Data Fetching

**The number of requests must not grow with the number of items shown.** One request for a list followed by one more per item is an N+1 problem.

## In the browser

- Do not fetch inside a list-item component, and do not call a query hook per row. The parent fetches the collection and passes data down.
- `Promise.all(ids.map(fetchOne))` is still N+1. Running in parallel hides the delay, not the request count.
- For bulk changes, send one bulk mutation and invalidate the cache once. Do not mutate or refetch per item.

Get related data in this order of preference:

1. Fields included in the list response
2. One batch request by ids
3. A server-side aggregate endpoint

When no batch endpoint exists, say so and propose one. Do not quietly ship the loop. If the user accepts it, limit concurrency and record why in a comment.

- ❌ Bad: 50 posts cause 51 requests

  ```tsx
  function PostRow({ post }: Readonly<PostRowProps>) {
    const { data: author } = useQuery({
      queryKey: ['user', post.authorId],
      queryFn: () => getUser(post.authorId),
    })

    return <li>{post.title} — {author?.name}</li>
  }
  ```

- ✅ Good: 50 posts cause 2 requests

  ```tsx
  export function PostList() {
    const { data: posts = [] } = useQuery({ queryKey: ['posts'], queryFn: getPosts })
    const authorIds = [...new Set(posts.map((post) => post.authorId))].sort()

    const { data: authors = [] } = useQuery({
      queryKey: ['users', authorIds],
      queryFn: () => getUsersByIds(authorIds),
      enabled: authorIds.length > 0,
    })
    const authorsById = new Map(authors.map((author) => [author.id, author]))

    return (
      <ul>
        {posts.map((post) => (
          <PostRow key={post.id} post={post} author={authorsById.get(post.authorId)} />
        ))}
      </ul>
    )
  }
  ```

## What is allowed

- Fetching details on demand, when a row is opened, hovered, or scrolled into view, if it is bounded and cached.
- Several components sharing one cached query key. That is one request.

## On the server

Do not query inside a loop. Use a join, an `IN` query, the ORM's relation loading, or a loader created per request.

## Waterfalls

A waterfall is a separate problem: requests that do not depend on each other run one after another. Start them together.

## Check it

For a list that loads related data, test that the request count is the same for 1 item and for many.

In reviews, N+1 over an unbounded list is **Critical**. Otherwise it is **Important**.
