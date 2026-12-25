export function MissingPage() {
  return <MissingRoute locale="en" />;
}

export function MissingRoute(props: { locale: string }) {
  const zh = props.locale === "zh" || props.locale === "zh-tw";
  return (
    <main className="ft-main" style={{ paddingTop: 48 }}>
      <div className="ft-panel" style={{ maxWidth: 480, margin: "0 auto", textAlign: "center" }}>
        <h1 style={{ fontSize: 24, marginBottom: 10 }}>{zh ? "未找到该页面（404）" : "Page not found (404)"}</h1>
        <p style={{ color: "var(--ft-ink-muted)", marginBottom: 18 }}>
          {zh ? "该路径在 FrameTrogon 目录中不存在。" : "The page you requested does not exist on FrameTrogon."}
        </p>
        <a className="ft-btn ft-btn-cobalt" href={zh ? "/zh" : "/"}>{zh ? "返回目录" : "Back to directory"}</a>
      </div>
    </main>
  );
}
