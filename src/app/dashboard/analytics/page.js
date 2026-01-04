import {FilledUpArrowIcon, TrendDownIcon, TrendUpIcon } from '@/components/Icons';
import Card from '../../../components/Card';
import { CardTable, DataColumn, IdentityColumn } from '../../../components/CardTable';
import StatCard from '../../../components/StatCard';
import { InputField, MoreVertIconButton, TextButton } from '@/components/PageComponents';
import CircularProgress from '@/components/CircularProgress';
import LinearProgress from '@/components/LinearProgress';
import { stringToColor } from '@/app/utils';

export default function AnalyticsPage() {
  const transactions = [
    { icon: '💳', name: 'Paypal', desc: 'Received Money', amount: '+$24,820', trending: 'up' },
    { icon: '💳', name: 'Credit Card', desc: 'Digital Ocean', amount: '-$1,250', trending: 'down' },
    { icon: '💳', name: 'Mastercard', desc: 'Netflix', amount: '-$99', trending: 'down' },
    { icon: '💰', name: 'Wallet', desc: "Mac'D", amount: '-$82', trending: 'down' },
    { icon: '📈', name: 'Transfer', desc: 'Refund', amount: '+$8,934', trending: 'up' },
    { icon: '💰', name: 'Wallet', desc: 'Buy Apple Watch', amount: '-$399', trending: 'down' }
  ];

  const planUpgradeOffers = [
    {planName: "Platinum", offer:"5,250", duration:"Year"}
  ]

  const paymentDetails = [
    {paymentType: "Credit Card", cardType: "mastercard", iconLink:"/icons/mastercard.png", maskedNumber: "2566 xxxx xxxx 8908"},
    {paymentType: "Credit Card", cardType: "card-2", iconLink:"/icons/card-2.png", maskedNumber: "2566 xxxx xxxx 8908"}
  ]

  const schedule = [
    { item: 'Call with Woods', time: '21 Jul | 08:20-10:30', badge: 'Business' },
    { item: 'Call with Hilda', time: '24 Jul | 11:30-12:00', badge: 'Meditation' },
    { item: 'Conference call', time: '28 Jul | 05:00-6:45', badge: 'Dinner' },
    { item: 'Meeting with Mark', time: '03 Aug | 07:00-8:30', badge: 'Meeting' },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Row 1 - Transactions, Upgrade Plan, Meeting Schedule */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <TrendByDataCard title={"Transactions"} data={transactions} />
          <UpgradePlanCard planUpgradeOffers={planUpgradeOffers} paymentDetails={paymentDetails} />
          <MeetingScheduleCard />
      </div>

      {/* Row 2 - Team Members, Deposit & Withdraw */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <TeamMembersCard />
          <div className="flex flex-col md:flex-row bg-white rounded-md shadow-sm overflow-hidden h-full">
            <div className='flex-1 shadow-none overflow-hidden'>
              <DepositCard />
            </div>
            <div className="hidden md:block w-px my-4 bg-[rgba(58,53,65,0.12)]"></div>
            <div className='flex-1 shadow-none overflow-hidden'>
              <WithdrawCard />
            </div>
          </div>
      </div>

      {/* Row 3 - Total Earning, Finance Summary, Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-[361px_1fr_265px] gap-6">
        <TotalEarningCard />
        <FinanceSummaryCard />
        <AnalyticsCard />
      </div>

      {/* Row 4 - Transactions Traffic, Developer Meetup, Sales by Countries */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <TransactionsTrafficCard />
          <DeveloperMeetupCard />
          <SalesByCountriesCard />
      </div>

      {/* Row 5 - Activity Timeline, Cafe Badilico */}
      {/* <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-[2] h-full">
          <ActivityTimelineCard />
        </div>
        <div className="flex-1 h-full">
          <CafeBadilicoCard />
        </div>
      </div> */}
    </div>
  );
}

function TrendByDataCard({title, data}) {
  return (
    <CardTable 
      title={title} 
      headerAction={<MoreVertIconButton />}
      rows={data.map((tx) => [
        <IdentityColumn iconCSS="bg-gradient-to-br from-red-100 to-red-200 rounded-md w-10 h-10" icon={tx.icon} title={tx.name} subTitle={tx.desc} />,
        <DataColumn className="justify-end" value={tx.amount} trendIcon={tx.trending} />
      ])}
    />
  )
}

function UpgradePlanCard({planUpgradeOffers, paymentDetails}) {
  return (
    <Card title="Upgrade Your Plan" headerAction={<MoreVertIconButton />}>
      <div className="flex flex-col space-y-3 h-full">
        <p className="text-xs" style={{ color: 'rgba(58, 53, 65, 0.68)' }}>
          Please make the payment to start enjoying all the features of our premium plan as soon as possible.
        </p>

        {planUpgradeOffers.map((data, idx) => (
          <div
            key={idx}
            className="p-2.5 rounded-md flex items-center gap-3"
            style={{ background: 'linear-gradient(0deg, rgba(255, 255, 255, 0.88), rgba(255, 255, 255, 0.88)), #9155FD' }}
          >
            <img src="/upgrade-plans/platinum-upgrade-plan.svg" className="w-10 h-10" />
            <div className="flex-1">
              <div className="text-sm font-semibold" style={{ color: 'rgba(58, 53, 65, 0.87)' }}>
                {data.planName}
              </div>
              <div className="text-xs text-[#9155FD]">Upgrade Plan</div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-medium" style={{ color: 'rgba(58, 53, 65, 0.87)' }}>
                <span className="text-sm align-top">$</span>{data.offer}
                <span className="text-sm">/{data.duration}</span>
              </div>
            </div>
          </div>
        ))}

        
        <div className="mt-2">
          <div className="text-sm font-semibold mb-2" style={{ color: 'rgba(58, 53, 65, 0.87)' }}>
            Payment details
          </div>

          {paymentDetails.map((data, idx) => (
            <div key={idx} className="flex items-center gap-3 pt-1.5 mb-4">
              <div className="rounded-md bg-[#F4F5FA]">
                <img
                  src={data.iconLink}
                  alt="Card"
                  className="w-10 h-8 object-center object-cover"
                />
              </div>
              <div className="flex-1">
                <div className="text-sm font-semibold" style={{ color: 'rgba(58, 53, 65, 0.87)' }}>
                  {data.paymentType}
                </div>
                <div className="text-xs" style={{ color: 'rgba(58, 53, 65, 0.68)' }}>
                  {data.maskedNumber}
                </div>
              </div>
              <InputField
                placeholder="CVV"
                className="w-20"
              />
            </div>
          ))}

          <div className="text-xs text-[#9155FD] mb-3">Add Payment Method</div> 
        </div>
        
        <InputField
          type="email"
          placeholder="Email Address"
          className="w-full"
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
    { name: 'Call with Hilda', time: '21 Jul | 08:20-10:30', badge: 'Meditation' },
    { name: 'Conference call', time: '21 Jul | 08:20-10:30', badge: 'Dinner' },
    { name: 'Meeting with Mark', time: '21 Jul | 08:20-10:30', badge: 'Meeting' },
    { name: 'Meeting in Oakland', time: '21 Jul | 08:20-10:30', badge: 'Meeting' },
    { name: 'Meeting with Mark', time: '21 Jul | 08:20-10:30', badge: 'Meeting' },
  ];

  return (
    <CardTable 
      title="Meeting Schedule" 
      headerAction={<MoreVertIconButton />}
      rows={meetings.map((meeting, idx) => [
        <IdentityColumn iconCSS="bg-blue-100 rounded-full w-10 h-10" icon={meeting.icon} title={meeting.name} subTitle={meeting.time} />,
        <DataColumn className="justify-end" badge={meeting.badge} />
      ])}>
    </CardTable>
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
      headerAction={<MoreVertIconButton />}
      rows={members.map((member) => [
        <IdentityColumn 
          iconCSS="rounded-full bg-gradient-to-br from-blue-300 to-blue-500 w-10 h-10" 
          title={member.name} 
          subTitle={member.role}
        />,
        <DataColumn badge={member.project} />,
        <DataColumn value={member.tasks} />,
        <div className="flex items-center">
          <CircularProgress />
        </div>
      ])}
    />
  );
}

function DepositCard() {
  const deposits = [
    {
      name: 'Gumroad Account',
      description: 'Sell UI Kit',
      amount: '+$4,650',
      icon: 'https://api.builder.io/api/v1/image/assets/TEMP/d52cf7a1e563888668d69c2df3121b1aff8c0d88?width=60'
    },
    {
      name: 'Mastercard',
      description: 'Wallet deposit',
      amount: '+$92,705',
      icon: 'https://api.builder.io/api/v1/image/assets/TEMP/cfa7c1a0bd29f60a15b0a919ec1db473c0277d5a?width=60'
    },
    {
      name: 'Stripe Account',
      description: 'iOS Application',
      amount: '+$957',
      icon: 'https://api.builder.io/api/v1/image/assets/TEMP/69a04359823addfeb110d481d8ab148a21e5df3e?width=60'
    },
    {
      name: 'American Bank',
      description: 'Bank Transfer',
      amount: '+$6,837',
      icon: 'https://api.builder.io/api/v1/image/assets/TEMP/02f9e2571cb146d5319e85001603c36a86adc027?width=60'
    },
    {
      name: 'Bank Account',
      description: 'Wallet deposit',
      amount: '+$8,934',
      icon: 'https://api.builder.io/api/v1/image/assets/TEMP/4de8cf5a8e7cbc1eac1cf70f7654e597533cefc7?width=60'
    },
  ];

  return (
    <CardTable
      title="Deposit"
      headerAction={<TextButton title="View All" />}
      rows={deposits.map((item) => [
        <IdentityColumn icon={item.icon} alt={item.alt} title={item.name} subTitle={item.description} />,
        <DataColumn className="justify-end text-green-500" value={item.amount} />
      ])}
    />
  );
}

function WithdrawCard() {
  const withdrawals = [
    {
      name: 'Google Adsense',
      description: 'Paypal deposit',
      amount: '-$145',
      icon: 'https://api.builder.io/api/v1/image/assets/TEMP/e2a774f9b7f2aaf9b1dc37ee3232d600bd36eed6?width=58'
    },
    {
      name: 'Github Enterprise',
      description: 'Security & compliance',
      amount: '-$1870',
      icon: 'https://api.builder.io/api/v1/image/assets/TEMP/77dea5ccac101c7d80659ced19d99e24e3f6ea70?width=60'
    },
    {
      name: 'Upgrade Slack Plan',
      description: 'Debit card deposit',
      amount: '-$450',
      icon: 'https://api.builder.io/api/v1/image/assets/TEMP/082c3f73a588dcd27a03cde1371ee820bd87b30f?width=60'
    },
    {
      name: 'Digital Ocean',
      description: 'Cloud Hosting',
      amount: '-$540',
      icon: 'https://api.builder.io/api/v1/image/assets/TEMP/aaee44d3874468964e973b19f33d1acd61030473?width=60'
    },
    {
      name: 'AWS Account',
      description: 'Choosing a Cloud Platform',
      amount: '-$21',
      icon: 'https://api.builder.io/api/v1/image/assets/TEMP/286f51780cfb26c656562c6bd8d46ed5be6d3db0?width=60'
    },
  ];

  return (
    <CardTable
      title="Withdraw"
      headerAction={<TextButton title="View All" />}
      rows={withdrawals.map((item) => [
        <IdentityColumn icon={item.icon} alt={item.alt} title={item.name} subTitle={item.description} />,
        <DataColumn className="justify-end text-red-500" value={item.amount} />
      ])}
    />
  );
}

function TotalEarningCard() {
  const earningItems = [
    {
      name: 'Zipcar',
      description: 'Vuejs, React & HTML',
      amount: '$24,895.65',
      logo: 'https://api.builder.io/api/v1/image/assets/TEMP/2ab576d1fe34952753bd7128af7090bb5408dc8b?width=80',
      progress: 75,
      color: '#9155FD'
    },
    {
      name: 'Bitbank',
      description: 'Sketch, Figma & XD',
      amount: '$8,6500.20',
      logo: 'https://api.builder.io/api/v1/image/assets/TEMP/326092fcd1b0e5b06588b924e3bf107bb78ade20?width=80',
      progress: 75,
      color: '#16B1FF'
    },
    {
      name: 'Aviato',
      description: 'HTML & Anguler',
      amount: '$1,2450.80',
      logo: 'https://api.builder.io/api/v1/image/assets/TEMP/c52cc37541897a08adf5838e045e3972b620f611?width=80',
      progress: 75,
      color: '#8A8D93'
    }
  ];

  return (
    <CardTable 
      title="Total Earning" 
      headerAction={<MoreVertIconButton />}
      headers={[
        <div className="flex flex-col gap-0.5">
          <div className="flex items-center gap-0.5">
            <span className="text-[34px] font-medium leading-[42px] tracking-[0.25px]" style={{ color: 'rgba(58, 53, 65, 0.87)' }}>
              $24,895
            </span>
            <FilledUpArrowIcon />
            <span className="text-sm font-semibold leading-5 tracking-[0.15px]" style={{ color: '#56CA00' }}>
              10%
            </span>
          </div>
          <p className="text-xs font-normal leading-[19.9px] tracking-[0.4px]" style={{ color: 'rgba(58, 53, 65, 0.68)' }}>
            Compared to $84,325 last year
          </p>
        </div>
      ]}
      rows={earningItems.map((item, idx) => [
        <IdentityColumn icon={item.logo} alt={item.name} title={item.name} subTitle={item.description} />,
        <DataColumn value={item.amount} progressIcon={<LinearProgress progress={50} showText={false} />} />
      ])}
    />
  )
}

function FinanceSummaryCard() {
  const FinanceIcon = () => {
    return (
      <div 
        className="flex items-start justify-center p-2.5 gap-2.5 rounded-[56px]"
        style={{ background: 'linear-gradient(0deg, rgba(255, 255, 255, 0.88) 0%, rgba(255, 255, 255, 0.88) 100%), #9155FD' }}
      >
        <img 
          src="https://api.builder.io/api/v1/image/assets/TEMP/86555ecd5c29372cbe26eecb0c78502691b08da2?width=56"
          alt="Help"
          className="w-7 h-7"
        />
      </div>
    )
  }
  return (
    <Card title="Finance Summary" subTitle="Check out each Column for more details" headerAction={<FinanceIcon />}>
      <div className='flex flex-col gap-6'>
        <div className="flex items-center gap-4">
          <div className="flex flex-col gap-0.5 flex-1">
            <p className="text-sm font-normal leading-5 tracking-[0.15px]" style={{ color: 'rgba(58, 53, 65, 0.68)' }}>
              Annual Companies Taxes
            </p>
            <div className="text-xl font-medium leading-8 tracking-[0.15px]" style={{ color: 'rgba(58, 53, 65, 0.87)' }}>
              $1450.35
            </div>
          </div>
          <div className="flex flex-col gap-0.5 flex-1">
            <p className="text-sm font-normal leading-5 tracking-[0.15px]" style={{ color: 'rgba(58, 53, 65, 0.68)' }}>
              Next Tax Review Date
            </p>
            <div className="text-xl font-medium leading-8 tracking-[0.15px]" style={{ color: 'rgba(58, 53, 65, 0.87)' }}>
              July 14, 2021
            </div>
          </div>
        </div>

        {/* Second Row - Product Price and Satisfaction Rate */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-4 flex-1">
            <div className="flex flex-col gap-0.5 flex-1">
              <p className="text-sm font-normal leading-5 tracking-[0.15px]" style={{ color: 'rgba(58, 53, 65, 0.68)' }}>
                Average Product Price
              </p>
              <div className="text-xl font-medium leading-8 tracking-[0.15px]" style={{ color: 'rgba(58, 53, 65, 0.87)' }}>
                $85.50
              </div>
            </div>
            <div className="flex flex-col gap-2.5 flex-1">
              <p className="text-sm font-normal leading-5 tracking-[0.15px]" style={{ color: 'rgba(58, 53, 65, 0.68)' }}>
                Satisfaction Rate
              </p>
              <div className="flex items-center gap-5">
                <LinearProgress progress="75" />
              </div>
            </div>
          </div>
        </div>

        {/* Third Row - Avatars and Badge */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-4 flex-1">
            {/* Stacked Avatars */}
            <div className="flex flex-col gap-0.5 flex-1">
              <div className="relative w-34 h-10">
                <div 
                  className="absolute left-0 top-0 w-10 h-10 rounded-full border-2 border-white"
                  style={{ 
                    background: 'url("https://api.builder.io/api/v1/image/assets/TEMP/cc8c8fc850f90a1e19fc58c5a5daf656081dd6f8?width=80") lightgray 50% / cover no-repeat'
                  }}
                ></div>
                <div 
                  className="absolute left-8 top-0 w-10 h-10 rounded-full border-2 border-white"
                  style={{ 
                    background: 'url("https://api.builder.io/api/v1/image/assets/TEMP/6bcd7292be0de70433f48d9ded9fac09a8cd8af6?width=80") lightgray 50% / cover no-repeat'
                  }}
                ></div>
                <div 
                  className="absolute left-16 top-0 w-10 h-10 rounded-full border-2 border-white"
                  style={{ 
                    background: 'url("https://api.builder.io/api/v1/image/assets/TEMP/1f9d232243a3f448fb99a8a34e6ce45c3d3fde89?width=80") lightgray 50% / cover no-repeat'
                  }}
                ></div>
                <div className="absolute left-24 top-0 w-10 h-10 flex items-center justify-center rounded-full" style={{ background: '#EEE' }}>
                  <span className="text-lg font-normal leading-5 tracking-[0.14px]" style={{ color: '#616161' }}>
                    +3
                  </span>
                </div>
              </div>
            </div>

            {/* 5 Days Ago Badge */}
            <div className="flex flex-col gap-0.5 flex-1">
              <div 
                className="inline-flex h-5 px-[6.5px] items-center justify-center rounded-full w-fit"
                style={{ background: 'linear-gradient(0deg, rgba(255, 255, 255, 0.88) 0%, rgba(255, 255, 255, 0.88) 100%), #9155FD' }}
              >
                <span className="text-xs font-medium leading-5 tracking-[0.14px]" style={{ color: '#9155FD' }}>
                  5 Days Ago
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}

function AnalyticsCard() {
  const analyticsData = [
    {
      icon: 'https://api.builder.io/api/v1/image/assets/TEMP/ff11567411f9180a3d56aaa6a32723d035be696d?width=80',
      value: '42.8k',
      label: 'Number of like'
    },
    {
      icon: 'https://api.builder.io/api/v1/image/assets/TEMP/b322febceff54a0fdd627649ab7b2884bb928cec?width=80',
      value: '21.2k',
      label: 'Number of Followers'
    },
    {
      icon: 'https://api.builder.io/api/v1/image/assets/TEMP/dd98f797a770714ec4ae8288c47c19d2ee80ffc0?width=80',
      value: '2.4k',
      label: 'Number of Comments'
    },
    {
      icon: 'https://api.builder.io/api/v1/image/assets/TEMP/a8c293f9c1a232d2ba914827525cbf2a0dd3f463?width=80',
      value: '389.50k',
      label: 'Number of Visits'
    }
  ];

  return (
    <CardTable 
      title="Analytics" 
      headerAction={<MoreVertIconButton />}
      rows={analyticsData.map((item) => [
        <IdentityColumn titleCSS="text-xl" icon={item.icon} alt={item.label} title={item.value} subTitle={item.label} />,
        <DataColumn value={item.amount} />
      ])}
    />
  );
}

function TransactionsTrafficCard() {
  const sources = [
    { name: 'Direct', count: '86,471', percent: '15%', trend: 'down' },
    { name: 'Organic Search', count: '57,484', percent: '85%', trend: 'up' },
    { name: 'Referral', count: '2,534', percent: '48%', trend: 'up' },
    { name: 'Mail', count: '977', percent: '36%', trend: 'down' },
    { name: 'Social', count: '92', percent: '55%', trend: 'down' },
    { name: 'Other', count: '28', percent: '12%', trend: 'down' },
  ];

  return (
    <CardTable 
      title="Transactions" 
      headerAction={<MoreVertIconButton />}
      rowSections={true}
      headers={[
        <div className="flex items-end">
          <div className="flex-1">
            <div className="text-5xl font-medium mb-1" style={{ color: 'rgba(58, 53, 65, 0.87)' }}>
              4,590
            </div>
            <div className="text-xs" style={{ color: 'rgba(58, 53, 65, 0.68)' }}>
              Total Traffic
            </div>
          </div>
        </div>,
        "",
        <div className="flex items-end gap-1 h-20">
          {[38, 28, 80, 66, 48, 60, 38].map((h, i) => (
            <div
              key={i}
              className="w-1.5 bg-[#9155FD] rounded-full"
              style={{ height: `${h}px` }}
            ></div>
          ))}
        </div>
      ]}
      rows={sources.map((source) => [
        <IdentityColumn 
          titleCSS="text-sm"
          iconCSS='h-8'
          icon={
            <div style={{backgroundColor: stringToColor(source.name).bg}} className='rounded-full h-3 w-3' />
          }
          title={source.name}
        />,
        <DataColumn className="justify-end mx-8" value={source.count} />,
        <DataColumn value={source.percent} trendIcon={source.trend} />
      ])}
    />
  );
}

function DeveloperMeetupCard() {
  const meetUpData = {
    eventName: "Developer Meetup",
    desc: "The WordPress open source, free software project is the community behind the…",
    day: "Tuesday",
    date: "24",
    month: "January",
    duration: "10:20 - 12:30",
    after: "After 1 week",
    place: "The Rochard NYC, 1305 Lexington Ave, New York"
  };

  return (
    <CardTable 
      imageLink="https://api.builder.io/api/v1/image/assets/TEMP/d1f69fb1417b3b24ad1ea19f7d90fc3856bbaafd?width=723"
      imageAlt="Developer Meetup"
      rowSections={true}
      removeCardHeader={true}
      rows={[[
          <div className="py-2 flex items-start gap-4">
            <div
              className="w-12 h-14 rounded-md flex flex-col items-center justify-center flex-shrink-0"
              style={{ background: 'linear-gradient(0deg, rgba(255, 255, 255, 0.88), rgba(255, 255, 255, 0.88)), #9155FD' }}
            >
              <div className="text-sm text-[#9155FD]">{meetUpData.month.substring(0,3)}</div>
              <div className="text-xl font-medium text-[#9155FD]">{meetUpData.date}</div>
            </div>
            <div className="flex-1">
              <div className="text-base font-semibold mb-0.5" style={{ color: 'rgba(58, 53, 65, 0.87)' }}>
                {meetUpData.eventName}
              </div>
              <div className="text-xs" style={{ color: 'rgba(58, 53, 65, 0.68)' }}>
                {meetUpData.desc}
              </div>
            </div>
          </div>
        ],[
          <div className="py-2 flex items-center text-center gap-4">
            <div className='flex flex-col flex-1 items-center'>
              <img src='/icons/star.svg' className='h-5 w-5' />
              <div className="text-xs text-[rgba(58,53,65,0.68)]">
                Intrested
              </div>
            </div>
            <div className='flex flex-col flex-1 items-center'>
              <img src='/icons/checked.svg' className='h-5 w-5' />
              <div className="text-xs text-[rgba(58,53,65,0.68)]">
                Joined
              </div>
            </div>
            <div className='flex flex-col flex-1 items-center'>
              <img src='/icons/person.svg' className='h-5 w-5' />
              <div className="text-xs text-[rgba(58,53,65,0.68)]">
                Invited
              </div>
            </div>
            <div className='flex flex-col flex-1 items-center'>
              <div className="text-xs text-[rgba(58,53,65,0.68)]">
                More
              </div>
            </div>
          </div>
        ],[
          <div className="pt-2 flex flex-col items-start gap-4">
            <div className='flex flex-row gap-2'>
              <img src='/icons/clock.svg' className='h-5 w-5' />
              <div className='flex-col flex text-xs text-[rgba(58,53,65,0.68)] gap-1'>
                <p>{meetUpData.day}, {meetUpData.date} {meetUpData.month}, {meetUpData.duration}</p>
                <p>{meetUpData.after}</p>
              </div>
            </div>
            <div className='flex flex-row gap-2'>
              <img src='/icons/location.svg' className='h-5 w-5' />
              <div className='flex-col flex text-xs text-[rgba(58,53,65,0.68)]'>
                <p>{meetUpData.place}</p>
              </div>
            </div>
          </div>
      ]]}
    />
  );
}

function SalesByCountriesCard() {
  const countries = [
    { code: 'US', name: 'United States of America', amount: '$8,656k', trend: 'up', trendValue: '25.8%', sales:'894k' },
    { code: 'UK', name: 'United Kingdom', amount: '$2,415k', trend: 'down', trendValue: '25.8%', sales:'645k' },
    { code: 'IN', name: 'India', amount: '$865k', trend: 'up', trendValue: '25.8%', sales:'148k' },
    { code: 'JA', name: 'Japan', amount: '$745k', trend: 'up', trendValue: '25.8%', sales:'86k' },
    { code: 'KO', name: 'Korea', amount: '$45k', trend: 'up', trendValue: '25.8%', sales:'42k' },
    { code: 'CH', name: 'China', amount: '$12k', trend: 'up', trendValue: '25.8%', sales:'8k' },
  ];

  return (
    <CardTable 
      title="Sales by Countries" 
      headerAction={<MoreVertIconButton />}
      rows={countries.map((country) => [
        <IdentityColumn 
          title={country.amount} 
          subTitle={country.name}
          titleCSS="items-center"
          titleAddOn={
            <div className='flex text-xs items-center'>
              {country.trend == "up" ? <TrendUpIcon /> : <TrendDownIcon />} {country.trendValue}
            </div>
          }
          icon={
            <div 
              style={{backgroundColor: stringToColor(country.code).bg, color: stringToColor(country.code).text}} 
              className='flex rounded-full bg-[#9155FD] items-center justify-center h-10 w-10'
            >
              {country.code}
            </div>
          }
        />,
        <DataColumn value={country.sales} valueSubtitle="Sales" />
      ])}
    />
  );
}

function ActivityTimelineCard() {
  return (
    <Card
      image="https://api.builder.io/api/v1/image/assets/TEMP/f34dc3ad0730d5b0aefaf48050d961f18a42d444?width=1494"
      title="Activity Timeline"
      alt="Timeline"
      headerAction={<MoreVertIconButton />}
    >
      <div className="flex flex-col space-y-4 h-full">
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
    <Card title="Cafe Badilico" headerAction={<MoreVertIconButton />}>
      <div className="flex flex-col space-y-4 h-full">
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
