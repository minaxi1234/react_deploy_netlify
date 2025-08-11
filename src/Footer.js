import { useStoreState } from "easy-peasy"

const Footer = () => {
  const postCount = useStoreState((state)=> state.postCount)
  return (
    <footer>
      <p>{postCount} Blog Post</p>
    </footer>
  )
}

export default Footer