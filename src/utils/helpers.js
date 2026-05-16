export const getBackgroundByCondition = (condition) => {
  if (!condition) return "url('https://images.unsplash.com/photo-1501691223387-dd0500403074?q=80&w=2000&auto=format&fit=crop')";
  
  const code = condition.toLowerCase();
  
  if (code.includes('clear')) return "url('https://images.unsplash.com/photo-1601297183305-6df142704ea2?q=80&w=2000&auto=format&fit=crop')"; // Sunny/Clear
  if (code.includes('cloud')) return "url('https://images.unsplash.com/photo-1561553590-267fc716698a?q=80&w=2000&auto=format&fit=crop')"; // Cloudy
  if (code.includes('rain') || code.includes('drizzle')) return "url('https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?q=80&w=2000&auto=format&fit=crop')"; // Rain
  if (code.includes('snow')) return "url('https://images.unsplash.com/photo-1483664852095-d6cc6870702d?q=80&w=2000&auto=format&fit=crop')"; // Snow
  if (code.includes('thunderstorm')) return "url('https://images.unsplash.com/photo-1605727216801-e27ce1d0ce49?q=80&w=2000&auto=format&fit=crop')"; // Thunderstorm
  
  // default
  return "url('https://images.unsplash.com/photo-1501691223387-dd0500403074?q=80&w=2000&auto=format&fit=crop')";
};

export const formatDate = (timestamp) => {
  const date = new Date(timestamp * 1000);
  return new Intl.DateTimeFormat('uz-UZ', { weekday: 'short', day: 'numeric', month: 'short' }).format(date);
};

export const formatTime = (timestamp) => {
  const date = new Date(timestamp * 1000);
  return new Intl.DateTimeFormat('uz-UZ', { hour: '2-digit', minute: '2-digit' }).format(date);
};
