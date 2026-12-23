
import {
  Search,
  MapPin,
  Sun,
  Cloud,
  CloudRain,
  CloudSun,
  Moon,
  Wind,
  Droplets,
  Eye,
  Gauge,
  Sunrise,
  Sunset,
  Thermometer,
  Navigation,
  Sparkles,
  CalendarDays,
  Clock,
} from 'lucide-react';
import { useState, useEffect } from 'react';



interface WeatherData {
  location: {
    name: string;
    country: string;
    localtime: string;
  };
  current: {
    temp_c: number;
    feelslike_c: number;
    wind_kph: number;
    wind_dir: string;
    humidity: number;
    dewpoint_c: number;
    vis_km: number;
    chance_of_rain:number;
    chance_of_snow:number;
    pressure_mb: number;
    is_day:number;
    cloud: number;
    condition: {
      text: string;
      icon: string;
    };
  };
}

function WeatherApp() {
  const [input, setInput] = useState<string>('London');
  const [data, setData] = useState<WeatherData | null>(null);
  const fetchData = async (input: string) => {
    try {
      const result = await fetch(`https://api.weatherapi.com/v1/current.json?key=fece10d9c1254501b93115317253005&q=${input}`);

      const response = await result.json();
      setData(response)
      console.log(response)
      setInput('')
    } catch (error) {
      console.log(error)
    }
  };
  useEffect(() => {
    fetchData('London');
  }, []);

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-950 via-[#0f1d38] to-slate-950 text-white antialiased selection:bg-sky-500/30 relative overflow-hidden font-sans">
      {/* Ambient Background Glows */}
      <div className="pointer-events-none fixed -top-40 -left-40 h-96 w-96 rounded-full bg-sky-500/20 blur-[120px]" />
      <div className="pointer-events-none fixed top-1/3 -right-32 h-[32rem] w-[32rem] rounded-full bg-indigo-500/15 blur-[130px]" />
      <div className="pointer-events-none fixed bottom-0 left-1/4 h-80 w-80 rounded-full bg-amber-400/10 blur-[120px]" />

      {/* Main Container */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        {/* Top Header Bar */}
        <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-300 to-orange-500 shadow-lg shadow-orange-500/20">
              <Sun className="h-5 w-5 text-slate-950" strokeWidth={2.5} />
            </div>
            <div>
              <h1 className="text-lg font-semibold tracking-tight text-white">
                Atmos<span className="text-sky-400">fera</span>
              </h1>
              <p className="text-xs text-slate-400">{data?.location ? data?.location.localtime : '00.00.00'}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Search Input (UI only) */}
            <div className="relative flex-1 sm:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Search city or airport..."
                className="w-full rounded-2xl border border-white/10 bg-white/5 py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-400 backdrop-blur-xl transition-all duration-300 hover:border-white/20 hover:bg-white/10 focus:border-sky-400/50 focus:outline-none cursor-pointer"
              />
            </div>

            {/* Unit Toggle (UI only) */}
            <div className="flex items-center rounded-2xl   ">
              <button onClick={() => fetchData(input)} className="rounded-xl bg-sky-500/20 px-5 py-2.5 text-xs font-semibold text-sky-300 shadow-inner transition-all">
                Search
              </button>
            </div>
          </div>
        </header>

        {/* Main Bento Grid */}
        <main className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* LEFT COLUMN (Hero + Hourly + Details) */}
          <div className="flex flex-col gap-6 lg:col-span-8">
            {/* Hero Current Weather Card */}
            <section className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-transparent p-6 sm:p-8 backdrop-blur-2xl shadow-2xl shadow-black/20 transition-all duration-500 hover:border-white/20">
              <div className="pointer-events-none absolute -right-12 -top-12 h-64 w-64 rounded-full bg-amber-400/15 blur-3xl transition-transform duration-700 group-hover:scale-110" />

              <div className="flex flex-col items-center justify-center gap-8 sm:flex-row sm:justify-between sm:items-center">
                {/* Left Info */}
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-slate-200 backdrop-blur-md">
                    <MapPin className="h-3.5 w-3.5 text-sky-400" />
                    <span>
                      {data?.location ? `${data.location.name}, ${data.location.country}` : 'Loading...'}
                    </span>

                  </div>

                  <div className="flex items-end gap-4">
                    <span className="text-7xl font-light tracking-tighter text-white sm:text-8xl">
                      {data?.current ? `${data?.current.temp_c}°` : ''}

                    </span>
                    <div className="pb-2">
                      <p className="text-xl font-medium text-slate-100">{data?.current.condition.text}</p>
                      <p className="text-sm text-slate-400">
                        {data?.current ? `
                        Humadity :${data?.current.humidity}` : ''}
                      </p>
                    </div>
                  </div>

                  <div className=" flex items-center  justify-center sm:justify-self-start  gap-2 rounded-xl   px-1 py-1.5 text-xs ">
                    {data?.current ?
                      <img src={data?.current.condition.icon} className='h-30 w-30 object-cover' alt="" /> : 'Loading'}
                  </div>
                </div>

                {/* Right Animated-Feel Sun Graphic */}
                <div className="flex items-center justify-center sm:pr-4">
                  <div className="relative flex h-36 w-36 items-center justify-center rounded-full bg-gradient-to-br from-amber-300/20 to-orange-500/10 ring-1 ring-amber-300/30 shadow-[0_0_60px_rgba(251,191,36,0.25)] transition-transform duration-700 group-hover:rotate-12 group-hover:scale-105">
                    <div className={` ${data?.current.is_day ? 'flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-amber-200 via-amber-400 to-orange-500 shadow-lg shadow-amber-500/40' : 'flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-gray-800 via-black to-slate-900 shadow-lg shadow-amber-500/40' } `}>
                        {data?.current.is_day ? 
                      <Sun className="h-12 w-12   text-amber-50 drop-shadow" strokeWidth={1.75} /> :
                      <Moon className="h-12 w-12   text-amber-50 drop-shadow" strokeWidth={1.75} />  }
                    </div>
                  </div>
                </div>
              </div>
            </section>


            {/* Atmospheric Details Grid */}
            <section className="grid grid-cols-2 gap-4 sm:grid-cols-3">

              <div className="group rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.08]">
                <div className="mb-3 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-slate-400">
                  <CloudRain className="h-4 w-4 text-sky-400" />
                  <span>Chances Of Rain</span>
                </div>
                <p className="text-2xl font-semibold text-white">
                  {data?.current ? `${data?.current.chance_of_rain}%` : ''}
                </p>
              </div>


              <div className="group rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.08]">
                <div className="mb-3 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-slate-400">
                  <CloudRain className="h-4 w-4 text-sky-400" />
                  <span>Chances Of Snow</span>
                </div>
                <p className="text-2xl font-semibold text-white">
                  {data?.current ? `${data?.current.chance_of_snow}%` : ''}
                </p>
              </div>

              {/* Feels Like */}
              <div className="group rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.08]">
                <div className="mb-3 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-slate-400">
                  <Thermometer className="h-4 w-4 text-rose-400" />
                  <span>Feels Like</span>
                </div>
                <p className="text-2xl font-semibold text-white">
                  {data?.current ? `${data?.current.feelslike_c}°C` : ''}
                </p>
                <p className="mt-1 text-xs text-slate-400">Similar to actual temperature</p>
              </div>

              {/* Wind */}
              <div className="group rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.08]">
                <div className="mb-3 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-slate-400">
                  <Wind className="h-4 w-4 text-sky-400" />
                  <span>Wind</span>
                </div>
                <p className="text-2xl font-semibold text-white">
                  {data?.current ? `${data?.current.wind_kph}°` : ''}
                  <span className="text-sm font-normal text-slate-400">km/h</span>
                </p>
                <p className="mt-1 text-xs text-slate-400">Direction: {data?.current.wind_dir} • Gentle breeze</p>
              </div>

              {/* Humidity */}
              <div className="group rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.08]">
                <div className="mb-3 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-slate-400">
                  <Droplets className="h-4 w-4 text-cyan-400" />
                  <span>Humidity</span>
                </div>
                <p className="text-2xl font-semibold text-white">{data?.current.humidity}%</p>
                <p className="mt-1 text-xs text-slate-400">Dew point is {data?.current.dewpoint_c}° right now</p>
              </div>

              {/* Visibility */}
              <div className="group rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.08]">
                <div className="mb-3 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-slate-400">
                  <Eye className="h-4 w-4 text-emerald-400" />
                  <span>Visibility</span>
                </div>
                <p className="text-2xl font-semibold text-white">
                  {data?.current.vis_km} <span className="text-sm font-normal text-slate-400">km</span>
                </p>
                <p className="mt-1 text-xs text-slate-400">Perfectly clear view</p>
              </div>

              {/* Pressure */}
              <div className="group rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.08]">
                <div className="mb-3 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-slate-400">
                  <Gauge className="h-4 w-4 text-violet-400" />
                  <span>Pressure</span>
                </div>
                <p className="text-2xl font-semibold text-white">
                  {data?.current.pressure_mb} <span className="text-sm font-normal text-slate-400">hPa</span>
                </p>
                <p className="mt-1 text-xs text-slate-400">Steady atmospheric pressure</p>
              </div>

              {/* Sunrise / Sunset */}
              <div className="group rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.08]">
                <div className="mb-3 flex items-center justify-between text-xs font-medium uppercase tracking-wider text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <Cloud className="h-4 w-4 text-amber-400" /> Cloud
                  </span>
                </div>
                <div className="flex items-center justify-between pt-1">
                  <div className="">
                    <span className='text-3xl'>
                      {data?.current.cloud}%
                    </span>
                    <p className='mt-1 text-xs text-slate-400'>Clouds Condition</p>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* RIGHT COLUMN (7-Day Forecast + Saved Cities) */}
          <aside className="flex flex-col gap-6 lg:col-span-4">


          </aside>
        </main>
      </div>
    </div>
  );
}

export default WeatherApp;