import DashboardLayout from '../../../components/Footer';

export default function CalendarPage() {
  return (
    <DashboardLayout>
      <div className="p-6">
        <div className="bg-white rounded-md shadow-sm p-12 text-center">
          <h1 className="text-2xl font-medium mb-4" style={{ color: 'rgba(58, 53, 65, 0.87)' }}>
            Calendar
          </h1>
          <p style={{ color: 'rgba(58, 53, 65, 0.68)' }}>
            Calendar content goes here
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
}
