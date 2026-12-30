export function SiteFooter({ content }) {
  return (
    <footer className="site-footer">
      <div className="footer-inner section-wrap">
        <span>© 2026 Thiago Arcoverde. {content.note}</span>
      </div>
    </footer>
  )
}
