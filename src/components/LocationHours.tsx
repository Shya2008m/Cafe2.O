import React, { useState } from 'react';
import { 
  MapPin, 
  Clock, 
  Phone, 
  Mail, 
  Waves, 
  Sun, 
  Navigation, 
  CalendarCheck,
  Check
} from 'lucide-react';
import { CAFE_INFO } from '../data/menuData';

export const LocationHours: React.FC = () => {
  const [tableReserveName, setTableReserveName] = useState('');
  const [tableReserveTime, setTableReserveTime] = useState('09:30 AM');
  const [tableReserveGuests, setTableReserveGuests] = useState('2');
  const [reservationSuccess, setReservationSuccess] = useState(false);

  const handleReserve = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tableReserveName.trim()) return;
    setReservationSuccess(true);
    setTimeout(() => {
      setReservationSuccess(false);
      setTableReserveName('');
    }, 4000);
  };

  return (
    <section id="location-hours-section" className="py-16 bg-[#F9F3EA] border-b border-[#4A3728]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#E6D5C3] text-[#4A3728] font-sans text-[10px] font-bold uppercase tracking-[0.25em] mb-2">
            <MapPin className="w-3.5 h-3.5" />
            <span>Boardwalk Location</span>
          </div>
          <h2 className="font-serif-heading text-3xl sm:text-4xl font-bold text-[#4A3728]">
            Beachfront Location & Hours
          </h2>
          <p className="font-sans text-xs sm:text-sm text-[#7A6453] mt-2">
            Open daily with outdoor teak deck seating, warm fireplace patio, and direct beach access.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Hours & Contact & Live Surf */}
          <div className="lg:col-span-7 space-y-6 flex flex-col justify-between">
            
            {/* Hours Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 bg-[#FDF8F1] border border-[#4A3728]/15">
                <div className="w-8 h-8 rounded-full bg-[#E6D5C3] text-[#4A3728] flex items-center justify-center mb-3">
                  <Clock className="w-4 h-4" />
                </div>
                <h3 className="font-serif-heading font-bold text-base text-[#4A3728]">Weekdays (Mon – Fri)</h3>
                <p className="font-serif-heading text-lg font-bold text-[#4A3728] mt-1">
                  6:30 AM – 5:00 PM
                </p>
                <p className="font-sans text-xs text-[#7A6453] mt-1">
                  Kitchen open till 3:30 PM • Espresso & pastries all day
                </p>
              </div>

              <div className="p-5 bg-[#FDF8F1] border border-[#4A3728]/15">
                <div className="w-8 h-8 rounded-full bg-[#E6D5C3] text-[#4A3728] flex items-center justify-center mb-3">
                  <Sun className="w-4 h-4" />
                </div>
                <h3 className="font-serif-heading font-bold text-base text-[#4A3728]">Weekends & Sunset</h3>
                <p className="font-serif-heading text-lg font-bold text-[#4A3728] mt-1">
                  6:00 AM – 6:30 PM
                </p>
                <p className="font-sans text-xs text-[#7A6453] mt-1">
                  Acoustic sunset sessions on the deck 4:00 – 6:30 PM
                </p>
              </div>
            </div>

            {/* Live Surf & Ocean Conditions Widget */}
            <div className="p-5 bg-[#4A3728] text-[#FDF8F1] border border-[#4A3728] relative overflow-hidden">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Waves className="w-4 h-4 text-[#D9C5B2]" />
                  <span className="font-serif-heading font-bold text-base text-[#FDF8F1]">
                    Live Surfers Bay Conditions
                  </span>
                </div>
                <span className="font-sans text-[10px] px-2 py-0.5 bg-[#D9C5B2]/20 text-[#D9C5B2] uppercase tracking-wider font-bold">
                  Live Report
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-center font-sans">
                <div className="bg-[#3A2B1F] p-2.5 border border-[#D9C5B2]/15">
                  <div className="text-[10px] uppercase tracking-wider text-[#D9C5B2]">Wave Height</div>
                  <div className="text-sm font-bold text-[#FDF8F1] mt-0.5">{CAFE_INFO.surfReport.height}</div>
                </div>

                <div className="bg-[#3A2B1F] p-2.5 border border-[#D9C5B2]/15">
                  <div className="text-[10px] uppercase tracking-wider text-[#D9C5B2]">Water Temp</div>
                  <div className="text-sm font-bold text-[#FDF8F1] mt-0.5">{CAFE_INFO.surfReport.waterTemp}</div>
                </div>

                <div className="bg-[#3A2B1F] p-2.5 border border-[#D9C5B2]/15">
                  <div className="text-[10px] uppercase tracking-wider text-[#D9C5B2]">Surface</div>
                  <div className="text-sm font-bold text-[#FDF8F1] mt-0.5">{CAFE_INFO.surfReport.condition}</div>
                </div>

                <div className="bg-[#3A2B1F] p-2.5 border border-[#D9C5B2]/15">
                  <div className="text-[10px] uppercase tracking-wider text-[#D9C5B2]">Tide</div>
                  <div className="text-sm font-bold text-[#FDF8F1] mt-0.5">{CAFE_INFO.surfReport.tide.split(' ')[0]}</div>
                </div>
              </div>
            </div>

            {/* Address & Contact Info Bar */}
            <div className="p-5 bg-[#FDF8F1] border border-[#4A3728]/15 space-y-3 font-sans">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#4A3728] shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm">
                  <div className="font-bold text-[#4A3728]">{CAFE_INFO.address}</div>
                  <div className="text-[#7A6453]">Right across from Lifeguard Tower 4 & Public Boardwalk Ramp</div>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 text-xs text-[#7A6453] pt-2 border-t border-[#4A3728]/15">
                <span className="flex items-center gap-1.5 font-medium">
                  <Phone className="w-3.5 h-3.5 text-[#4A3728]" />
                  {CAFE_INFO.phone}
                </span>
                <span className="flex items-center gap-1.5 font-medium">
                  <Mail className="w-3.5 h-3.5 text-[#4A3728]" />
                  {CAFE_INFO.email}
                </span>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Deck Table Reservation */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="p-6 sm:p-7 bg-[#FDF8F1] border border-[#4A3728]/15 flex-1 flex flex-col justify-between font-sans">
              
              <div>
                <div className="flex items-center gap-2 text-[#7A6453] text-[10px] font-bold uppercase tracking-[0.25em] mb-1">
                  <CalendarCheck className="w-4 h-4 text-[#4A3728]" />
                  <span>Reserve a Seaside Deck Table</span>
                </div>
                <h3 className="font-serif-heading text-xl sm:text-2xl font-bold text-[#4A3728]">
                  Guaranteed Ocean View
                </h3>
                <p className="text-xs text-[#7A6453] mt-1 mb-5">
                  Walk-ins are always welcomed. Reserve ahead for brunch groups or special beach outings.
                </p>

                {reservationSuccess ? (
                  <div className="p-5 bg-[#E6D5C3] border border-[#4A3728]/20 text-[#4A3728] text-center space-y-2 animate-in fade-in">
                    <div className="w-10 h-10 rounded-full bg-[#4A3728] text-[#FDF8F1] flex items-center justify-center mx-auto">
                      <Check className="w-5 h-5 text-[#D9C5B2]" />
                    </div>
                    <h4 className="font-serif-heading font-bold text-base">Table Reserved</h4>
                    <p className="text-xs text-[#4A3728]">
                      We saved an ocean deck spot for {tableReserveName} for {tableReserveGuests} guests at {tableReserveTime}.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleReserve} className="space-y-3.5">
                    <div>
                      <label className="block text-xs uppercase tracking-wider font-semibold text-[#4A3728] mb-1">
                        Primary Guest Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Jordan Miller"
                        value={tableReserveName}
                        onChange={(e) => setTableReserveName(e.target.value)}
                        className="w-full text-xs p-3 bg-[#F9F3EA] border border-[#4A3728]/20 text-[#4A3728] focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs uppercase tracking-wider font-semibold text-[#4A3728] mb-1">
                          Preferred Time
                        </label>
                        <select
                          value={tableReserveTime}
                          onChange={(e) => setTableReserveTime(e.target.value)}
                          className="w-full text-xs p-3 bg-[#F9F3EA] border border-[#4A3728]/20 text-[#4A3728] focus:outline-none"
                        >
                          <option>07:30 AM (Sunrise)</option>
                          <option>08:30 AM</option>
                          <option>09:30 AM (Peak Brunch)</option>
                          <option>11:00 AM</option>
                          <option>01:30 PM</option>
                          <option>04:30 PM (Sunset)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs uppercase tracking-wider font-semibold text-[#4A3728] mb-1">
                          Party Size
                        </label>
                        <select
                          value={tableReserveGuests}
                          onChange={(e) => setTableReserveGuests(e.target.value)}
                          className="w-full text-xs p-3 bg-[#F9F3EA] border border-[#4A3728]/20 text-[#4A3728] focus:outline-none"
                        >
                          <option value="1">1 Person</option>
                          <option value="2">2 Guests</option>
                          <option value="4">4 Guests</option>
                          <option value="6">6 Guests (Group)</option>
                          <option value="8+">8+ Large Party</option>
                        </select>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 px-4 bg-[#4A3728] hover:opacity-90 text-[#FDF8F1] font-sans text-xs uppercase tracking-[0.2em] font-bold transition-all"
                    >
                      Reserve Ocean Table
                    </button>
                  </form>
                )}
              </div>

              {/* Beach Map Graphic Mockup */}
              <div className="mt-6 pt-4 border-t border-[#4A3728]/15">
                <div className="flex items-center justify-between text-xs text-[#7A6453]">
                  <span className="flex items-center gap-1">
                    <Navigation className="w-3.5 h-3.5 text-[#4A3728]" />
                    GPS: 33.5427° N, 117.7854° W
                  </span>
                  <span className="text-[#4A3728] font-bold uppercase tracking-wider cursor-pointer hover:underline">
                    Directions →
                  </span>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
