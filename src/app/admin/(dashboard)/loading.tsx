export default function AdminLoading() {
  return (
    <main className="admin-loading" role="status" aria-label="Loading CMS">
      <span className="admin-loading-label">Loading workspace</span>
      <div className="admin-loading-heading" aria-hidden="true" />
      <div className="admin-loading-description" aria-hidden="true" />
      <div className="admin-loading-stats" aria-hidden="true">
        <span /><span /><span />
      </div>
      <div className="admin-loading-list" aria-hidden="true">
        <span /><span /><span /><span />
      </div>
    </main>
  );
}
