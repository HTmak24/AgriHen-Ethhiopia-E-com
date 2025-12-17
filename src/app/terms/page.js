export const metadata = {
  title: 'Terms of Service - AgriHen Ethiopia',
}

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-green-50 py-16">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-md border border-slate-100">
        <h1 className="text-2xl font-bold mb-4 text-slate-800">Terms of Service</h1>
        <p className="text-slate-600 mb-4">These Terms govern your use of AgriHen Ethiopia. By using the site you agree to these terms.</p>
        <section className="space-y-3 text-slate-700">
          <p><strong>Use of Service:</strong> You may use the service for lawful purposes and agree to provide accurate information.</p>
          <p><strong>Purchases:</strong> Orders are subject to availability and confirmation of payment.</p>
          <p><strong>Liability:</strong> We work to ensure product quality but are not liable for indirect losses.</p>
          <p className="text-sm text-slate-500">For questions about these terms, contact support@agrihen.et.</p>
        </section>
      </div>
    </main>
  )
}
