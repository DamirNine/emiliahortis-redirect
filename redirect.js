const destination = new URL('https://emihortis.ru/');
if (location.protocol === 'http:') destination.protocol = 'http:';
destination.pathname = location.pathname;
destination.search = location.search;
destination.hash = location.hash;
location.replace(destination.href);
