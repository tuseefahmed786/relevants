import style from "@styles/Globals.scss";
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html>
      <body className={style.body}>
        {children}
      </body>
    </html>
  );
}
