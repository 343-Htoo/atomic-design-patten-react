// src/components/templates/DashboardTemplate.tsx
interface TemplateProps {
  sidebar: React.ReactNode;
  content: React.ReactNode;
}

export const DashboardTemplate = ({ sidebar, content }: TemplateProps) => (
  <div className="min-h-screen bg-slate-50 p-4 md:p-10">
    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
      <aside className="lg:col-span-4">{sidebar}</aside>
      <main className="lg:col-span-8">{content}</main>
    </div>
  </div>
);