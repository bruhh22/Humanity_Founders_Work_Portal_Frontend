import HumanityFounderNavbarLogo from './HumanityFounderNavbarLogo';


const ManagerHeader = () => (
  <div className="flex items-center justify-between mb-8">
    <HumanityFounderNavbarLogo />

    <div className="flex items-center gap-3">
      <div className="text-right">
        <div className="text-sm font-semibold text-gray-900">Name surname</div>
        <div className="text-xs text-gray-500">Project manager</div>
      </div>
      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-400 to-orange-600"></div>
    </div>
  </div>
);

export default ManagerHeader;