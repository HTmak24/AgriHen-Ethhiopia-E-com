export const metadata = {
  title: 'Privacy Policy - AgriHen Ethiopia',
}

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-green-50 py-16">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-md border border-slate-100">
        <h1 className="text-2xl font-bold mb-4 text-slate-800">Privacy Policy</h1>
        <p className="text-slate-600 mb-4">We respect your privacy. This page summarizes what data we collect and how we use it.</p>
        <section className="space-y-3 text-slate-700">
          <p><strong>Data we collect:</strong> Basic contact information you provide (name, email), and messages you send us.</p>
          <p><strong>How we use it:</strong> To respond to inquiries, send optional newsletters, and improve our services.</p>
          <p><strong>Sharing:</strong> We do not sell your personal data. We may share information with service providers to operate the site.</p>
          <p className="text-sm text-slate-500">For full details, contact us at support@agrihen.et.</p>
        </section>
      </div>
    </main>
  )
}
