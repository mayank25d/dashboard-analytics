import Card from '../../../components/Card';
import CardTable from '../../../components/CardTable';
import StatCard from '../../../components/StatCard';

export default function AnalyticsPage() {
  return (
    <div className="p-6 space-y-6">
      {/* Row 1 - Transactions, Upgrade Plan, Meeting Schedule */}
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1">
          <TransactionsCard />
        </div>
        <div className="flex-1">
          <UpgradePlanCard />
        </div>
        <div className="flex-1">
          <MeetingScheduleCard />
        </div>
      </div>

      {/* Row 2 - Team Members, Total Earning, Finance Summary */}
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-[2]">
          <TeamMembersCard />
        </div>
        <div className="flex-1 flex flex-col gap-6">
          <TotalEarningCard />
          <FinanceSummaryCard />
        </div>
      </div>

      {/* Row 3 - Deposit, Withdraw, Analytics */}
      <div className="flex flex-col md:flex-row gap-6">
        <div className="flex-1">
          <DepositCard />
        </div>
        <div className="flex-1">
          <WithdrawCard />
        </div>
        <div className="flex-1">
          <AnalyticsCard />
        </div>
      </div>

      {/* Row 4 - Transactions Traffic, Developer Meetup, Sales by Countries */}
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1">
          <TransactionsTrafficCard />
        </div>
        <div className="flex-1">
          <DeveloperMeetupCard />
        </div>
        <div className="flex-1">
          <SalesByCountriesCard />
        </div>
      </div>

      {/* Row 5 - Activity Timeline, Cafe Badilico */}
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-[2]">
          <ActivityTimelineCard />
        </div>
        <div className="flex-1">
          <CafeBadilicoCard />
        </div>
      </div>
    </div>
  );
}

function TransactionsCard() {
  const transactions = [
    { icon: '💳', name: 'Paypal', desc: 'Received Money', amount: '+$24,820', trending: 'up' },
    { icon: '💳', name: 'Credit Card', desc: 'Digital Ocean', amount: '-$1,250', trending: 'down' },
    { icon: '💳', name: 'Mastercard', desc: 'Netflix', amount: '-$99', trending: 'down' },
    { icon: '💰', name: 'Wallet', desc: "Mac'D", amount: '-$82', trending: 'down' },
    { icon: '📈', name: 'Transfer', desc: 'Refund', amount: '+$8,934', trending: 'up' },
    { icon: '💰', name: 'Wallet', desc: 'Buy Apple Watch', amount: '-$399', trending: 'down' },
  ];

  return (
    <Card title="Transactions">
      <div className="space-y-7">
        {transactions.map((tx, idx) => (
          <div key={idx} className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-red-100 to-red-200 rounded-md flex items-center justify-center text-xl flex-shrink-0">
              {tx.icon}
            </div>
            <div className="flex-1">
              <div className="text-sm font-semibold" style={{ color: 'rgba(58, 53, 65, 0.87)' }}>
                {tx.name}
              </div>
              <div className="text-xs" style={{ color: 'rgba(58, 53, 65, 0.68)' }}>
                {tx.desc}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="text-sm font-semibold" style={{ color: 'rgba(58, 53, 65, 0.87)' }}>
                {tx.amount}
              </div>
              {tx.trending === 'up' ? (
                <svg width="24" height="24" fill="#56CA00">
                  <path d="M7.41 15.41L12 10.83L16.59 15.41L18 14L12 8L6 14L7.41 15.41Z" />
                </svg>
              ) : (
                <svg width="24" height="24" fill="#FF4C51">
                  <path d="M7.41 8.58984L12 13.1698L16.59 8.58984L18 9.99984L12 15.9998L6 9.99984L7.41 8.58984Z" />
                </svg>
              )}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function UpgradePlanCard() {
  return (
    <Card title="Upgrade Your Plan">
      <div className="space-y-3.5">
        <p className="text-xs" style={{ color: 'rgba(58, 53, 65, 0.68)' }}>
          Please make the payment to start enjoying all the features of our premium plan as soon as possible.
        </p>

        <div
          className="p-2.5 rounded-md flex items-center gap-3"
          style={{ background: 'linear-gradient(0deg, rgba(255, 255, 255, 0.88), rgba(255, 255, 255, 0.88)), #9155FD' }}
        >
          <div className="w-10 h-10 border border-[#9155FD] rounded-md flex items-center justify-center text-xl">
            💼
          </div>
          <div className="flex-1">
            <div className="text-sm font-semibold" style={{ color: 'rgba(58, 53, 65, 0.87)' }}>
              Platinum
            </div>
            <div className="text-xs text-[#9155FD]">Upgrade Plan</div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-medium" style={{ color: 'rgba(58, 53, 65, 0.87)' }}>
              <span className="text-sm align-top">$</span>5,250
              <span className="text-sm">/Year</span>
            </div>
          </div>
        </div>

        <div className="mt-2">
          <div className="text-sm font-semibold mb-2" style={{ color: 'rgba(58, 53, 65, 0.87)' }}>
            Payment details
          </div>

          <div className="flex items-center gap-3 pt-1.5 mb-4">
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/e4dac5e7b8b47334b91ee1ff1b83e82506a32287?width=84"
              alt="Card"
              className="w-[42px] h-[30px]"
            />
            <div className="flex-1">
              <div className="text-sm font-semibold" style={{ color: 'rgba(58, 53, 65, 0.87)' }}>
                Credit card
              </div>
              <div className="text-xs" style={{ color: 'rgba(58, 53, 65, 0.68)' }}>
                2566 xxxx xxxx 8908
              </div>
            </div>
            <input
              type="text"
              placeholder="CVV"
              className="w-20 px-3 py-2 text-base border border-[rgba(58,53,65,0.23)] rounded-md"
              style={{ color: 'rgba(58, 53, 65, 0.68)' }}
            />
          </div>

          <div className="text-xs text-[#9155FD] mb-3">Add Payment Method</div>
        </div>

        <input
          type="email"
          placeholder="Email Address"
          className="w-full px-3 py-2 text-base border border-[rgba(58,53,65,0.23)] rounded-md"
          style={{ color: 'rgba(58, 53, 65, 0.38)' }}
        />

        <button className="w-full py-2 px-5 bg-[#9155FD] text-white rounded-md text-sm font-medium uppercase shadow-md hover:shadow-lg transition-shadow">
          Contact Now
        </button>
      </div>
    </Card>
  );
}

function MeetingScheduleCard() {
  const meetings = [
    { name: 'Call with Woods', time: '21 Jul | 08:20-10:30', badge: 'Business' },
    { name: 'Call with Hilda', time: '24 Jul | 11:30-12:00', badge: 'Meditation' },
    { name: 'Conference call', time: '28 Jul | 05:00-6:45', badge: 'Dinner' },
    { name: 'Meeting with Mark', time: '03 Aug | 07:00-8:30', badge: 'Meeting' },
  ];

  return (
    <Card title="Meeting Schedule">
      <div className="space-y-5">
        {meetings.map((meeting, idx) => (
          <div key={idx} className="flex items-start gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
              👤
            </div>
            <div className="flex-1">
              <div className="text-sm font-semibold" style={{ color: 'rgba(58, 53, 65, 0.87)' }}>
                {meeting.name}
              </div>
              <div className="text-xs" style={{ color: 'rgba(58, 53, 65, 0.68)' }}>
                {meeting.time}
              </div>
            </div>
            <span className="px-2 py-1 text-xs rounded-full bg-purple-100 text-purple-600 whitespace-nowrap">
              {meeting.badge}
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
}

function TeamMembersCard() {
  const members = [
    { name: 'Dean Hogan', role: 'iOS developer', project: 'Zipcar', tasks: '87/135' },
    { name: 'Hilda Rice', role: 'HTML developer', project: 'Brandi', tasks: '340/420' },
    { name: "Andrew O'Brian", role: 'React developer', project: 'Whoop', tasks: '50/82' },
    { name: 'Carl Oliver', role: 'Angular developer', project: 'Figma', tasks: '98/260' },
    { name: 'Carl Oliver', role: 'VueJs developer', project: 'Aviato', tasks: '12/25' },
  ];

  return (
    <CardTable
      title="Team Members"
      headers={['NAME', 'PROJECT', 'TASKS', 'PROGRESS']}
      rows={members.map((member) => [
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-300 to-blue-500 flex items-center justify-center">
            👤
          </div>
          <div>
            <div className="text-sm font-semibold" style={{ color: 'rgba(58, 53, 65, 0.87)' }}>
              {member.name}
            </div>
            <div className="text-xs" style={{ color: 'rgba(58, 53, 65, 0.68)' }}>
              {member.role}
            </div>
          </div>
        </div>,
        <span className="px-2 py-1 text-xs rounded bg-purple-100 text-purple-600">
          {member.project}
        </span>,
        <span style={{ color: 'rgba(58, 53, 65, 0.87)' }}>{member.tasks}</span>,
        <div className="flex items-center gap-2">
          <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
            <div className="h-full bg-[#9155FD]" style={{ width: '60%' }}></div>
          </div>
        </div>,
      ])}
    />
  );
}

function TotalEarningCard() {
  return (
    <Card title="Total Earning">
      <div className="space-y-5">
        <div>
          <div className="text-5xl font-medium mb-1" style={{ color: 'rgba(58, 53, 65, 0.87)' }}>
            $24,895
          </div>
          <div className="flex items-center gap-1 text-xs" style={{ color: 'rgba(58, 53, 65, 0.68)' }}>
            <span className="text-[#56CA00] font-medium">▲ 10%</span>
            <span>Compared to $84,325 last year</span>
          </div>
        </div>

        <div className="space-y-3">
          {[
            { name: 'Zipcar', amount: '$24,895.65' },
            { name: 'Bitbank', amount: '$8,6500.20' },
            { name: 'Aviato', amount: '$1,2450.80' },
          ].map((item, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between pb-3 border-b border-[rgba(58,53,65,0.12)] last:border-0"
            >
              <div>
                <div className="text-sm font-medium" style={{ color: 'rgba(58, 53, 65, 0.87)' }}>
                  {item.name}
                </div>
                <div className="text-xs" style={{ color: 'rgba(58, 53, 65, 0.68)' }}>
                  Vuejs, React & HTML
                </div>
              </div>
              <div className="text-sm font-semibold" style={{ color: 'rgba(58, 53, 65, 0.87)' }}>
                {item.amount}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}

function FinanceSummaryCard() {
  return (
    <Card title="Finance Summary">
      <div className="space-y-4 text-xs" style={{ color: 'rgba(58, 53, 65, 0.68)' }}>
        <div className="text-xs mb-1">Check out each Column for more details</div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <div>Annual Companies Taxes</div>
            <div className="text-2xl font-medium" style={{ color: 'rgba(58, 53, 65, 0.87)' }}>
              $1457.35
            </div>
          </div>
          <div>
            <div>Next Tax Review Date</div>
            <div className="text-2xl font-medium" style={{ color: 'rgba(58, 53, 65, 0.87)' }}>
              July 14, 2021
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}

function DepositCard() {
  const items = [
    { icon: '💼', name: 'Gumroad Account', description: 'Sell UI Kit', amount: '+$2,450', bgColor: 'bg-green-100' },
    { icon: '💳', name: 'Mastercard', description: 'Wallet deposit', amount: '+$92,705', bgColor: 'bg-yellow-100' },
    { icon: '🔵', name: 'Stripe Account', description: 'iOS Application', amount: '+$9937', bgColor: 'bg-blue-100' },
    { icon: '🏦', name: 'American Bank', description: 'Bank Transfer', amount: '+$6,937', bgColor: 'bg-gray-100' },
  ];

  return <StatCard title="Deposit" items={items} linkText="View All" />;
}

function WithdrawCard() {
  const items = [
    { icon: '🎨', name: 'Google Adsense', description: 'Paypal deposit', amount: '-$145', bgColor: 'bg-red-100' },
    { icon: '🐙', name: 'Github Enterprise', description: 'Security & compliance', amount: '-$1870', bgColor: 'bg-purple-100' },
    { icon: '⬆️', name: 'Upgrade Slack Plan', description: 'Debit card deposit', amount: '-$450', bgColor: 'bg-blue-100' },
    { icon: '☁️', name: 'Digital Ocean', description: 'Cloud Hosting', amount: '-$540', bgColor: 'bg-cyan-100' },
  ];

  return <StatCard title="Withdraw" items={items} linkText="View All" />;
}

function AnalyticsCard() {
  return (
    <Card title="Analytics">
      <div className="space-y-6">
        {[
          { icon: '❤️', label: 'Number of like', value: '42.8k' },
          { icon: '📊', label: 'Number of Followers', value: '21.2k' },
          { icon: '💬', label: 'Number of Comments', value: '2.4k' },
          { icon: '👤', label: 'Number of Visits', value: '389.50k' },
        ].map((stat, idx) => (
          <div key={idx} className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center text-xl flex-shrink-0">
              {stat.icon}
            </div>
            <div>
              <div className="text-xl font-medium" style={{ color: 'rgba(58, 53, 65, 0.87)' }}>
                {stat.value}
              </div>
              <div className="text-xs" style={{ color: 'rgba(58, 53, 65, 0.68)' }}>
                {stat.label}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function TransactionsTrafficCard() {
  const sources = [
    { name: 'Direct', count: '86,471', percent: '15%', trend: 'down' },
    { name: 'Organic Search', count: '57,484', percent: '85%', trend: 'up' },
    { name: 'Referral', count: '2,534', percent: '48%', trend: 'up' },
    { name: 'Mail', count: '977', percent: '36%', trend: 'down' },
  ];

  return (
    <Card title="Transactions">
      <div className="space-y-4">
        <div className="flex items-end gap-6 mb-5">
          <div className="flex-1">
            <div className="text-5xl font-medium mb-1" style={{ color: 'rgba(58, 53, 65, 0.87)' }}>
              4,590
            </div>
            <div className="text-xs" style={{ color: 'rgba(58, 53, 65, 0.68)' }}>
              Total Traffic
            </div>
          </div>
          <div className="flex items-end gap-1 h-20">
            {[38, 28, 80, 66, 48, 60, 38].map((h, i) => (
              <div
                key={i}
                className="w-1.5 bg-[#9155FD] rounded-full"
                style={{ height: `${h}px` }}
              ></div>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          {sources.map((source, idx) => (
            <div key={idx}>
              {idx > 0 && <div className="h-px bg-[rgba(58,53,65,0.12)] my-2"></div>}
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 flex-1">
                  <span className="text-sm" style={{ color: 'rgba(58, 53, 65, 0.87)' }}>
                    {source.name}
                  </span>
                </div>
                <div className="text-sm font-semibold" style={{ color: 'rgba(58, 53, 65, 0.87)' }}>
                  {source.count}
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-semibold" style={{ color: 'rgba(58, 53, 65, 0.87)' }}>
                    {source.percent}
                  </span>
                  <svg width="24" height="24" fill={source.trend === 'up' ? '#56CA00' : '#FF4C51'}>
                    <path
                      d={
                        source.trend === 'up'
                          ? 'M7.41 15.41L12 10.83L16.59 15.41L18 14L12 8L6 14L7.41 15.41Z'
                          : 'M7.41 8.58984L12 13.1698L16.59 8.58984L18 9.99984L12 15.9998L6 9.99984L7.41 8.58984Z'
                      }
                    />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}

function DeveloperMeetupCard() {
  return (
    <Card title="Developer Meetup">
      <div className="space-y-4">
        <img
          src="https://api.builder.io/api/v1/image/assets/TEMP/d1f69fb1417b3b24ad1ea19f7d90fc3856bbaafd?width=723"
          alt="Developer Meetup"
          className="w-full h-42 object-cover rounded-md mb-3"
        />

        <div className="flex items-start gap-4">
          <div
            className="w-12 h-14 rounded-md flex flex-col items-center justify-center flex-shrink-0"
            style={{ background: 'linear-gradient(0deg, rgba(255, 255, 255, 0.88), rgba(255, 255, 255, 0.88)), #9155FD' }}
          >
            <div className="text-sm text-[#9155FD]">Jan</div>
            <div className="text-xl font-medium text-[#9155FD]">24</div>
          </div>
          <div className="flex-1">
            <div className="text-base font-semibold mb-0.5" style={{ color: 'rgba(58, 53, 65, 0.87)' }}>
              Developer Meetup
            </div>
            <div className="text-xs" style={{ color: 'rgba(58, 53, 65, 0.68)' }}>
              The WordPress open source, free software project is the community behind the…
            </div>
          </div>
        </div>

        <button className="w-full py-2 px-4 bg-[#9155FD] text-white rounded-md text-sm font-medium hover:shadow-md transition-shadow">
          Book Now
        </button>
      </div>
    </Card>
  );
}

function SalesByCountriesCard() {
  const countries = [
    { code: 'US', name: 'United States', amount: '$8,656k', trend: 'up' },
    { code: 'UK', name: 'United Kingdom', amount: '$2,415k', trend: 'down' },
    { code: 'IN', name: 'India', amount: '865k', trend: 'up' },
  ];

  return (
    <Card title="Sales by Countries">
      <div className="space-y-4">
        {countries.map((country, idx) => (
          <div key={idx} className="flex items-center justify-between pb-4 border-b border-[rgba(58,53,65,0.12)] last:border-0">
            <div>
              <div className="text-sm font-semibold" style={{ color: 'rgba(58, 53, 65, 0.87)' }}>
                {country.code} - {country.name}
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm font-semibold" style={{ color: 'rgba(58, 53, 65, 0.87)' }}>
                {country.amount}
              </div>
              <svg width="16" height="16" fill={country.trend === 'up' ? '#56CA00' : '#FF4C51'}>
                <path
                  d={
                    country.trend === 'up'
                      ? 'M3.7 7.7L8 3.4l4.3 4.3.8-.8L8 1.8 2.9 6.9l.8.8z'
                      : 'M3.7 6.3L8 10.6l4.3-4.3.8.8L8 12.2 2.9 7.1l.8-.8z'
                  }
                />
              </svg>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function ActivityTimelineCard() {
  return (
    <Card title="Activity Timeline">
      <img
        src="https://api.builder.io/api/v1/image/assets/TEMP/f34dc3ad0730d5b0aefaf48050d961f18a42d444?width=1494"
        alt="Timeline"
        className="w-full h-42 object-cover rounded-md mb-4"
      />

      <div className="space-y-4">
        <TimelineItem color="#FF4C51" title="8 Invoices have been paid" time="Wednesday" />
        <TimelineItem color="#9155FD" title="Create a new project for client 😎" time="April, 18" />
        <TimelineItem color="#16B1FF" title="Order #37745 from September" time="January, 10" />
      </div>
    </Card>
  );
}

function TimelineItem({ color, title, time }) {
  return (
    <div className="flex gap-4">
      <div className="flex flex-col items-center">
        <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: color }}></div>
        <div className="w-px flex-1 bg-[rgba(58,53,65,0.12)] my-1"></div>
      </div>
      <div className="flex-1">
        <div className="flex items-start justify-between mb-1">
          <h3 className="text-base font-semibold" style={{ color: 'rgba(58, 53, 65, 0.87)' }}>
            {title}
          </h3>
          <span className="text-xs" style={{ color: 'rgba(58, 53, 65, 0.38)' }}>
            {time}
          </span>
        </div>
      </div>
    </div>
  );
}

function CafeBadilicoCard() {
  return (
    <Card title="Cafe Badilico">
      <div className="space-y-4">
        <img
          src="https://api.builder.io/api/v1/image/assets/TEMP/d96d451127b2bafe68927181a9eb655a1328df29?width=722"
          alt="Cafe"
          className="w-full h-42 object-cover rounded-md"
        />

        <div>
          <div className="text-xl font-medium mb-2" style={{ color: 'rgba(58, 53, 65, 0.87)' }}>
            Cafe Badilico
          </div>
          <div className="flex items-center gap-1 mb-2">
            {[1, 2, 3, 4].map((i) => (
              <svg key={i} width="20" height="20" fill="#FFB400">
                <path d="M10 15.27l6.18 3.73-1.64-7.03L20 9.24l-7.19-.59L10 2l-2.81 6.63L0 9.24l5.46 3.73L3.82 19l6.18-3.73z" />
              </svg>
            ))}
          </div>
        </div>

        <div className="text-xs" style={{ color: 'rgba(58, 53, 65, 0.68)' }}>
          Italian Cafe with great ambiance
        </div>

        <div className="flex gap-2">
          {['5:30PM', '7:00PM', '7:15PM'].map((time) => (
            <span key={time} className="px-2 py-1 text-xs rounded-full bg-gray-200" style={{ color: '#8A8D93' }}>
              {time}
            </span>
          ))}
        </div>

        <button className="w-full py-2 px-4 text-[#9155FD] font-medium text-sm hover:bg-[#F4F5FA] rounded-md transition">
          Book Now
        </button>
      </div>
    </Card>
  );
}
