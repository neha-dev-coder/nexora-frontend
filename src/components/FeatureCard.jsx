const FeatureCard = ({ icon, title, description }) => {
  return (
    <div className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-blue-100 hover:bg-slate-50 hover:shadow-[0_32px_80px_rgba(45,111,243,0.12)]">
      <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-gradient-to-br from-blue-50 to-slate-100 text-blue-600 shadow-sm transition duration-300 group-hover:scale-105">
        <span className="text-2xl">{icon}</span>
      </div>
      <h3 className="text-xl font-semibold text-slate-900">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-slate-600">{description}</p>
    </div>
  );
};

export default FeatureCard;
