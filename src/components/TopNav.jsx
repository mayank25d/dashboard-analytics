export default function TopNav() {
  return (
    <div className="flex items-center justify-between px-0 py-2 bg-[#F4F5FA]">
      <div className="flex items-center gap-4 pl-3.5">
        <button className="p-2 rounded-full hover:bg-[rgba(58,53,65,0.04)]">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M15.5 14H14.71L14.43 13.73C15.41 12.59 16 11.11 16 9.5C16 5.91 13.09 3 9.5 3C5.91 3 3 5.91 3 9.5C3 13.09 5.91 16 9.5 16C11.11 16 12.59 15.41 13.73 14.43L14 14.71V15.5L19 20.49L20.49 19L15.5 14ZM9.5 14C7.01 14 5 11.99 5 9.5C5 7.01 7.01 5 9.5 5C11.99 5 14 7.01 14 9.5C14 11.99 11.99 14 9.5 14Z" fill="rgba(58, 53, 65, 0.87)"/>
          </svg>
        </button>
      </div>

      <div className="flex items-center gap-0 pr-6">
        {/* Language Selector */}
        <button className="p-2 rounded-full hover:bg-[rgba(58,53,65,0.04)]">
          <img 
            src="https://flagcdn.com/w40/us.png"
            alt="US Flag"
            className="w-6 h-4 object-cover"
          />
        </button>

        {/* Dark Mode Toggle */}
        <button className="p-2 rounded-full hover:bg-[rgba(58,53,65,0.04)]">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M9.37 5.51C9.19 6.15 9.1 6.82 9.1 7.5C9.1 11.58 12.42 14.9 16.5 14.9C17.18 14.9 17.85 14.81 18.49 14.63C17.45 17.19 14.93 19 12 19C8.14 19 5 15.86 5 12C5 9.07 6.81 6.55 9.37 5.51ZM12 3C7.03 3 3 7.03 3 12C3 16.97 7.03 21 12 21C16.97 21 21 16.97 21 12C21 11.54 20.96 11.08 20.9 10.64C19.92 12.01 18.32 12.9 16.5 12.9C13.52 12.9 11.1 10.48 11.1 7.5C11.1 5.69 11.99 4.08 13.36 3.1C12.92 3.04 12.46 3 12 3Z" fill="rgba(58, 53, 65, 0.87)"/>
          </svg>
        </button>

        {/* Notifications */}
        <button className="p-2 rounded-full hover:bg-[rgba(58,53,65,0.04)]">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M12 22C13.1 22 14 21.1 14 20H10C10 21.1 10.9 22 12 22ZM18 16V11C18 7.93 16.37 5.36 13.5 4.68V4C13.5 3.17 12.83 2.5 12 2.5C11.17 2.5 10.5 3.17 10.5 4V4.68C7.64 5.36 6 7.92 6 11V16L4 18V19H20V18L18 16ZM16 17H8V11C8 8.52 9.51 6.5 12 6.5C14.49 6.5 16 8.52 16 11V17Z" fill="rgba(58, 53, 65, 0.87)"/>
          </svg>
        </button>

        {/* User Avatar */}
        <button className="relative">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 overflow-hidden">
            <img 
              src="https://api.builder.io/api/v1/image/assets/TEMP/360608582a8bbe4dfb5910b94c5e89e2c23a58dd?width=80"
              alt="User Avatar"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute bottom-0 right-0 w-3 h-3 bg-[#56CA00] rounded-full border-2 border-white"></div>
        </button>
      </div>
    </div>
  );
}
