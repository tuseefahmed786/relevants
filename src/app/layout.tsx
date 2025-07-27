import style from "../styles/globals.scss";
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
