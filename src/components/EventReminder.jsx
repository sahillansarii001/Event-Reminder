export default function EventReminder() {
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="min-h-[100dvh] lg:h-[100dvh] w-full bg-slate-50 dark:bg-[#050505] p-2 sm:p-4 lg:p-6 font-sans text-slate-900 dark:text-slate-100 selection:bg-indigo-200 dark:selection:bg-indigo-900 flex flex-col lg:overflow-hidden">
      <div className="w-full flex-1 flex flex-col lg:flex-row gap-4 lg:gap-6 lg:min-h-0">
        
        {/* Left Column: Add Event Section */}
        <div className="w-full lg:w-[400px] xl:w-[480px] bg-white dark:bg-[#111111] rounded-[2rem] p-6 lg:p-8 shadow-sm border border-slate-200/60 dark:border-white/5 flex flex-col shrink-0 lg:overflow-y-auto no-scrollbar">
          <div>
            <div className="inline-flex items-center justify-center p-3 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-2xl mb-6">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white mb-2">New Event</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-8">
              Fill in the details below to add a new event to your schedule.
            </p>

            <form id="event-form" className="space-y-5">
              <div className="space-y-2">
                <label htmlFor="title" className="text-sm font-semibold text-slate-700 dark:text-slate-300">Event Title</label>
                <input 
                  id="title"
                  type="text" 
                  placeholder="e.g. Design Sync" 
                  className="w-full px-4 py-3.5 rounded-2xl bg-slate-50 dark:bg-[#1a1a1a] border-none focus:ring-2 focus:ring-indigo-500 focus:bg-white dark:focus:bg-[#222] transition-colors placeholder:text-slate-400 dark:placeholder:text-slate-600 text-slate-900 dark:text-white"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="date" className="text-sm font-semibold text-slate-700 dark:text-slate-300">Date</label>
                <input 
                  id="date"
                  type="date" 
                  min={today}
                  className="w-full px-4 py-3.5 rounded-2xl bg-slate-50 dark:bg-[#1a1a1a] border-none focus:ring-2 focus:ring-indigo-500 focus:bg-white dark:focus:bg-[#222] transition-colors text-slate-900 dark:text-white placeholder:text-slate-400"
                  required
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="time" className="text-sm font-semibold text-slate-700 dark:text-slate-300">Time <span className="text-slate-400 font-normal">(Optional)</span></label>
                <input 
                  id="time"
                  type="time" 
                  className="w-full px-4 py-3.5 rounded-2xl bg-slate-50 dark:bg-[#1a1a1a] border-none focus:ring-2 focus:ring-indigo-500 focus:bg-white dark:focus:bg-[#222] transition-colors text-slate-900 dark:text-white placeholder:text-slate-400"
                />
              </div>
              
              <div className="pt-4 pb-4">
                <button 
                  type="submit"
                  className="w-full py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition-all active:scale-[0.98] focus:outline-none focus:ring-4 focus:ring-indigo-500/20 shadow-lg shadow-indigo-600/20"
                >
                  Create Event
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Right Column: Added Events Section */}
        <div className="flex-1 bg-white dark:bg-[#111111] rounded-[2rem] p-6 lg:p-10 shadow-sm border border-slate-200/60 dark:border-white/5 flex flex-col min-w-0 min-h-0 lg:overflow-hidden">
          <div className="flex items-center justify-between mb-8 shrink-0">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white mb-2">Upcoming Events</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                You have <span id="event-count">0</span> <span id="event-label">events</span> on your schedule.
              </p>
            </div>
            <div id="calendar-icon" style={{display: 'none'}} className="sm:flex h-12 w-12 rounded-full bg-slate-50 dark:bg-[#1a1a1a] border border-slate-100 dark:border-white/5 items-center justify-center text-slate-400">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          </div>

          <div id="events-container" className="flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-4">
              {/* Empty state by default */}
              <div id="empty-state" className="h-full w-full flex flex-col items-center justify-center text-center p-8 rounded-3xl border-2 border-dashed border-slate-200 dark:border-[#222] bg-slate-50/50 dark:bg-[#151515]/50 min-h-[300px]">
                <div className="w-16 h-16 bg-white dark:bg-[#222] rounded-full flex items-center justify-center mb-4 shadow-sm border border-slate-100 dark:border-white/5">
                  <svg className="w-8 h-8 text-slate-400 dark:text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-1">No events scheduled</h3>
                <p className="text-slate-500 dark:text-slate-400 max-w-[250px]">
                  Your calendar is completely clear. Create a new event to get started.
                </p>
              </div>
          </div>
        </div>
      </div>

      {/* Vanilla JavaScript Runtime */}
      <script dangerouslySetInnerHTML={{__html: `
        document.addEventListener('DOMContentLoaded', () => {
            const form = document.getElementById('event-form');
            const titleInput = document.getElementById('title');
            const dateInput = document.getElementById('date');
            const timeInput = document.getElementById('time');
            const container = document.getElementById('events-container');
            const emptyState = document.getElementById('empty-state');
            const countEl = document.getElementById('event-count');
            const labelEl = document.getElementById('event-label');
            const calendarIcon = document.getElementById('calendar-icon');

            let events = [];

            function renderEvents() {
                // Clear container but keep empty state hidden unless length is 0
                Array.from(container.children).forEach(child => {
                    if (child.id !== 'empty-state') child.remove();
                });

                countEl.innerText = events.length;
                labelEl.innerText = events.length === 1 ? 'event' : 'events';

                if (events.length === 0) {
                    emptyState.style.display = 'flex';
                    calendarIcon.style.display = 'none';
                    return;
                }

                emptyState.style.display = 'none';
                calendarIcon.style.display = 'flex';

                events.forEach(ev => {
                    const month = new Date(ev.date).toLocaleDateString('en-US', { month: 'short' });
                    const day = new Date(ev.date).getDate();
                    let timeStr = '<span class="flex items-center gap-1.5 whitespace-nowrap font-medium text-slate-400">All day</span>';
                    
                    if(ev.time) {
                        const t = new Date('2000-01-01T' + ev.time).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
                        timeStr = \\\`<span class="flex items-center gap-1.5 whitespace-nowrap">
                             <svg class="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                               <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                             </svg>\\\${t}</span>\\\`;
                    }

                    const el = document.createElement('div');
                    el.className = 'group flex gap-4 sm:gap-6 items-center justify-between p-4 sm:p-5 rounded-3xl bg-slate-50 dark:bg-[#181818] border border-slate-100 dark:border-[#222] hover:border-indigo-200 dark:hover:border-indigo-500/30 transition-all hover:shadow-md hover:shadow-indigo-500/5';
                    el.innerHTML = \\\`
                      <div class="flex items-center gap-4 sm:gap-6 min-w-0">
                        <div class="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white dark:bg-[#222] border border-slate-100 dark:border-white/5 flex flex-col items-center justify-center shrink-0 shadow-sm relative overflow-hidden">
                          <div class="absolute top-0 w-full h-1 bg-indigo-500"></div>
                          <span class="text-[10px] sm:text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider mb-0.5 mt-1">\\\${month}</span>
                          <span class="text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-none">\\\${day}</span>
                        </div>
                        <div class="min-w-0 flex-1">
                          <h3 class="font-bold text-base sm:text-lg text-slate-900 dark:text-white mb-1 truncate" title="\\\${ev.title}">\\\${ev.title}</h3>
                          <div class="text-xs sm:text-sm flex gap-3 text-slate-500 dark:text-slate-400">
                            \\\${timeStr}
                          </div>
                        </div>
                      </div>
                      <button onclick="window.deleteEvent('\\\${ev.id}')" class="p-3 sm:p-3.5 rounded-2xl text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100 shrink-0" aria-label="Delete event">
                        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                           <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    \\\`;
                    container.appendChild(el);
                });
            }

            window.deleteEvent = function(id) {
                events = events.filter(ev => ev.id !== id);
                renderEvents();
            };

            form.addEventListener('submit', (e) => {
                e.preventDefault();
                
                const title = titleInput.value.trim();
                const date = dateInput.value;
                const time = timeInput.value;

                if (!title || !date) return;

                const eventDateTime = new Date(\\\`\\\${date}T\\\${time || '23:59:59'}\\\`);
                if (eventDateTime < new Date()) {
                  alert('You cannot schedule an event in the past.');
                  return;
                }

                const newEvent = {
                    id: crypto.randomUUID(),
                    title,
                    date,
                    time
                };

                events.push(newEvent);
                events.sort((a, b) => {
                    const datetimeA = new Date(\\\`\\\${a.date}T\\\${a.time || '00:00'}\\\`);
                    const datetimeB = new Date(\\\`\\\${b.date}T\\\${b.time || '00:00'}\\\`);
                    return datetimeA - datetimeB;
                });

                titleInput.value = '';
                dateInput.value = '';
                timeInput.value = '';
                
                renderEvents();
            });
            
            // Initial render
            renderEvents();
        });
      `}} />

    </div>
  );
}
