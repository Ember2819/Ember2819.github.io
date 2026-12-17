const icons: Record<string, React.ReactNode> = {
  "yt-listen": (
    <>
      <path d="M7 2h6v1H7zM5 3h2v1H5zm8 0h2v1h-2zM4 4h1v1H4zm11 0h1v1h-1zM3 5h1v2H3zm13 0h1v2h-1zM2 7h1v6H2zm15 0h1v6h-1zM1 11h1v4H1zm17 0h1v4h-1zM2 10h2v6H2zm14 0h2v6h-2zM4 9h2v8H4zm10 0h2v8h-2z" />
      <path fill="var(--accent)" d="M8 8h1v1h2v1h1v1h1v1h-1v1h-1v1H9v1H8z" />
    </>
  ),
  openstudio: (
    <>
      <path d="M2 5h16v1H2zm0 5h16v1H2zm0 5h16v1H2z" />
      <path fill="var(--background)" d="M4 3h5v5H4zm7 5h5v5h-5zm-6 5h5v5H5z" />
      <path d="M5 3h3v5H5zm1 10h3v5H6z" />
      <path fill="var(--accent)" d="M12 8h3v5h-3z" />
    </>
  ),
  "cu-linux": (
    <>
      <path d="M3 2h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1H9v2h1v2h1v2H9v-2H8v-2H7v-2H6v1H5v1H4v1H3z" />
      <path fill="var(--accent)" d="M14 2h1v2h2v1h-2v2h-1V5h-2V4h2z" />
    </>
  ),
  GeckoOS: (
    <path d="M2 3h16v1H2zM1 4h1v12H1zm17 0h1v12h-1zM2 16h16v1H2zM2 5h16v1H2zM4 8h1v1H4zm1 1h1v1H5zm1 1h1v1H6zm-1 1h1v1H5zm-1 1h1v1H4zM9 12h5v1H9z" />
  ),
};

export function ProjectIcon({ name }: { name: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" shapeRendering="crispEdges" className="project-icon">
      {icons[name]}
    </svg>
  );
}
