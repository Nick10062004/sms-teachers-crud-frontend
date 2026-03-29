export const metadata = {
  title: 'Teacher Management System',
  description: 'System for managing teachers',
};

export default function RootLayout({ children }) {
  return (
    <html lang="th">
      <body>
        {children}
      </body>
    </html>
  );
}
