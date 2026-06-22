function Layout() {
  return (
    <>
      <div>
        <link to={'/'}>Home</link>
        <link to={'/about'}>About</link>
        <link to={'/counter'}>Counter</link>
      </div>
      <outlet />
      <div>

      </div>
    </>
  )
}
export default Layout