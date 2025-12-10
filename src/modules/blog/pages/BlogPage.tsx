import { useQuery } from '@tanstack/react-query'
import { Card, List, Typography } from 'antd'

interface Post {
  id: number
  title: string
  body: string
}

const fetchPosts = async (): Promise<Post[]> => {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5')
  if (!res.ok) throw new Error('Failed to fetch')
  return res.json()
}

const BlogPage = () => {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['posts'],
    queryFn: fetchPosts,
  })

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold mb-2">Blog Page</h1>

      <Card>
        {isLoading && <p>Loading posts...</p>}
        {isError && (
          <p className="text-red-500">Error: {(error as Error).message}</p>
        )}

        {data && (
          <List
            bordered
            dataSource={data}
            renderItem={(item) => (
              <List.Item>
                <div>
                  <Typography.Title level={5} className="mb-1">
                    {item.title}
                  </Typography.Title>
                  <p className="text-sm text-slate-600">{item.body}</p>
                </div>
              </List.Item>
            )}
          />
        )}
      </Card>
    </div>
  )
}

export default BlogPage
