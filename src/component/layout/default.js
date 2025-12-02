export default function DefaultLayout({ children }) {
  return (
    <div className="app-container">
      <div className="content">
        {/* <div className="">sidebar</div> */}
        <main className="main-content-entry">{children}</main>
        {/* <div className="footer">footer</div> */}
      </div>
    </div>
  );
}
