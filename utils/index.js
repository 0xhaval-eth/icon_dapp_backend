const moment = require("moment-timezone");

exports.getTimestampToStringInPST = function (timestamp) {
  moment.tz.setDefault("America/Los_Angeles");
  return moment(+timestamp).format("MMMM Do YYYY, h:mm:ss a") + " Pacific";
};

exports.getTimestampToStringInPST1 = function (timestamp) {
  moment.tz.setDefault("America/Los_Angeles");
  return moment(+timestamp).format("YYYY-MM-DD HH:mm ZZ");
};

exports.getTimestampToStringInPST2 = function (timestamp) {
  moment.tz.setDefault("America/Los_Angeles");
  return moment(+timestamp).format("YYYY-MM-DD HH:mm a") + " Pacific";
};

exports.getCurrentTimestampInPST = function () {
  const currentDateTime = new Date();
  const utcDateTime = currentDateTime.toUTCString();
  const pstDateTime = new Date(utcDateTime);
  const offset = -8 * 60; // -8 hours * 60 minutes
  pstDateTime.setMinutes(pstDateTime.getMinutes() + offset);

  return +pstDateTime;
};

exports.getPSTTime = function (localDate) {
  // Convert local date to UTC
  const utcDate = new Date(localDate.toUTCString());
  
  // Determine if daylight saving time (DST) is in effect
  const isDST = (date) => {
    const january = new Date(date.getFullYear(), 0, 1);
    const july = new Date(date.getFullYear(), 6, 1);
    return Math.max(january.getTimezoneOffset(), july.getTimezoneOffset()) !== date.getTimezoneOffset();
  };
  
  // Calculate the PST offset
  const offset = isDST(localDate) ? -7 : -8;

  // Create a new Date object for PST
  const pstDate = new Date(utcDate.getTime() + (offset * 60 * 60 * 1000));

  return pstDate;
}

exports.getCurrentFormatTimeInPST = function () {
  const currentDateTime = new Date();
  const utcDateTime = currentDateTime.toUTCString();
  const pstDateTime = new Date(utcDateTime);
  const offset = -8 * 60; // -8 hours * 60 minutes
  pstDateTime.setMinutes(pstDateTime.getMinutes() + offset);
  const options = { timeZone: "America/Los_Angeles" }; // Timezone to PST
  const formattedDateTime = pstDateTime.toLocaleString("en-US", options);

  return formattedDateTime;
};

exports.getCeilFifteenMinuteClassTimeInPST = function () {
  const currentDateTime = new Date();
  const utcDateTime = currentDateTime.toUTCString();
  const pstDateTime = new Date(utcDateTime);
  const offset = -8 * 60; // -8 hours * 60 minutes
  pstDateTime.setMinutes(pstDateTime.getMinutes() + offset);

  const minutes = pstDateTime.getMinutes();

  if (minutes < 15) {
    pstDateTime.setMinutes(15);
    pstDateTime.setSeconds(0);
  } else if (minutes < 30) {
    pstDateTime.setMinutes(30);
    pstDateTime.setSeconds(0);
  } else if (minutes < 45) {
    pstDateTime.setMinutes(45);
    pstDateTime.setSeconds(0);
  } else {
    pstDateTime.setHours(pstDateTime.getHours() + 1);
    pstDateTime.setMinutes(0);
    pstDateTime.setSeconds(0);
  }

  return +pstDateTime;
};

exports.getTimestampFromPstToUTC = (timestamp) => {
  const dateTime = new Date(+timestamp);
  const pstDateTime = dateTime.toUTCString();
  const utcDateTime = new Date(pstDateTime);
  const offset = 8 * 60; // 8 hours * 60 minutes
  utcDateTime.setMinutes(utcDateTime.getMinutes() + offset);
  return +utcDateTime;
};

exports.getTimezoneName = (timezone) => {
  const abbrs = {
    EST: "Eastern Standard Time",
    EDT: "Eastern Daylight Time",
    CST: "Central Standard Time",
    CDT: "Central Daylight Time",
    MST: "Mountain Standard Time",
    MDT: "Mountain Daylight Time",
    PST: "Pacific Standard Time",
    PDT: "Pacific Daylight Time",
  };
  const zonekey = moment.tz(timezone).format("z");
  return abbrs[zonekey];
};

exports.timezonelist = function () {
  return [
    {
      offset: "GMT-4",
      name: "Eastern Time (US and Canada) GMT -4",
    },
    {
      offset: "GMT-7",
      name: "Pacific Time (US and Canada) GMT -7",
    },
    {
      offset: "GMT-6",
      name: "Mountain Time (US and Canada) GMT -6",
    },
    {
      offset: "GMT-5",
      name: "Central Time (US and Canada) GMT -5",
    },
    {
      offset: "GMT-7",
      name: "Arizona GMT -7",
    },
    {
      offset: "GMT-10",
      name: "Cook Islands, Hawaii, French Polynesia GMT -10",
    },
    {
      offset: "GMT-8",
      name: " Alaska, Anchorage GMT -8",
    },
    {
      offset: "GMT+1",
      name: "London GMT +1",
    },
    {
      offset: "GMT+1",
      name: "Dublin, Edinburgh, Lisbon GMT +1",
    },
    {
      offset: "GMT+2",
      name: "Amsterdam, Berlin, Bern, Rome, Stockholm, Vienna, Casablanca, Morocco GMT +2",
    },
    {
      offset: "GMT+2",
      name: "Belgrade, Bratislava, Budapest, Ljubljana, Prague GMT +2",
    },
    {
      offset: "GMT+2",
      name: "Brussels, Copenhagen, Madrid, Paris GMT +2",
    },
    {
      offset: "GMT+2",
      name: "Oslo, Sarajevo, Skopje, Warsaw, Zagreb GMT +2",
    },
    {
      offset: "GMT+3",
      name: "Athens, Bucharest, Helsinki, Kiev GMT +3",
    },
    {
      offset: "GMT+3",
      name: "Nicosia, Riga, Sofia, Tallinn, Vilnius GMT +3",
    },
    {
      offset: "GMT+3",
      name: "Moscow, St Petersburg, Istanbul, Minsk GMT +3",
    },
    {
      offset: "GMT+10",
      name: "Melbourne, Sydney, Currie, Canberra, Hobart GMT +10",
    },
    {
      offset: "GMT+9:30",
      name: "Adelaide GMT +9:30",
    },
    {
      offset: "GMT+10",
      name: "Brisbane GMT +10",
    },
    {
      offset: "GMT+10",
      name: "Queensland GMT +10",
    },
    {
      offset: "GMT+9:30",
      name: "Darwin GMT +9:30",
    },
    {
      offset: "GMT+8:45",
      name: "Eucla GMT +8:45",
    },
    {
      offset: "GMT+8",
      name: "Perth GMT +8",
    },
    {
      offset: "GMT+12",
      name: "Auckland, Wellington GMT +12",
    },
    {
      offset: "GMT-3",
      name: "Rio de Janeiro, Sao Paulo GMT -3",
    },
    {
      offset: "GMT-2",
      name: "Pernambuco, Fernando de Noronha, Mid-Atlantic GMT -2",
    },
    {
      offset: "GMT-4",
      name: "Campo Grande, Mato Groso GMT -4",
    },
    {
      offset: "GMT-3",
      name: "Buenos Aires GMT -3",
    },
    {
      offset: "GMT-4",
      name: "Santiago GMT -4",
    },
    {
      offset: "GMT-4",
      name: "Antigua, Aruba, Georgetown, La Paz, San Juan GMT -4",
    },
    {
      offset: "GMT-4",
      name: "Boa Vista, Tefe, Porto Velho GMT -4",
    },
    {
      offset: "GMT-3",
      name: "Bermuda, Halifax, New Brunswick, Paraguay GMT -3",
    },
    {
      offset: "GMT-3",
      name: "Atlantic Time (Canada) GMT -3",
    },
    {
      offset: "GMT-4",
      name: "Caracas GMT -4",
    },
    {
      offset: "GMT-5",
      name: "Rio Branco, Eirunepe GMT -5",
    },
    {
      offset: "GMT-5",
      name: "Bogota, Jamaica, Lima, Panama, Quito GMT -5",
    },
    {
      offset: "GMT-6",
      name: "Mexico City GMT -6",
    },
    {
      offset: "GMT-6",
      name: "Belize, Costa Rica, El Salvador, Guatemala GMT -6",
    },
    {
      offset: "GMT-3:30",
      name: "Newfoundland GMT -3:30",
    },
    {
      offset: "GMT+11",
      name: "Chersky, Severo-Kurilsk GMT +11",
    },
    {
      offset: "GMT+10",
      name: "Deputatsky, Khabarovsk, Oymyakom, Vladivostok GMT +10",
    },
    {
      offset: "GMT+11",
      name: "Guam, Magadan, Solomon Islands, New Caledonia GMT +11",
    },
    {
      offset: "GMT+9",
      name: "Olenyok, Vilyuysk, Yakutsk GMT +9",
    },
    {
      offset: "GMT+9",
      name: "Seoul, Osaka, Tokyo GMT +9",
    },
    {
      offset: "GMT+9",
      name: "Pyongyang GMT +9",
    },
    {
      offset: "GMT+8",
      name: "Taipei, Kuala Lumpur, Singapore GMT +8",
    },
    {
      offset: "GMT+8",
      name: "Bratsk, Chita, Irkutsk, Ulaan Bataar GMT +8",
    },
    {
      offset: "GMT+8",
      name: "Beijing, Chongqing, Hong Kong, Urumqi GMT +8",
    },
    {
      offset: "GMT+7",
      name: "Krasnoyarsk, Dudinka, Igarka, Tura GMT +7",
    },
    {
      offset: "GMT+7",
      name: "Bangkok, Hanoi, Jakarta GMT +7",
    },
    {
      offset: "GMT+6:30",
      name: "Rangoon GMT +6:30",
    },
    {
      offset: "GMT+5",
      name: "Astana, Dhaka, Novosibirsk GMT +5",
    },
    {
      offset: "GMT+5:45",
      name: "Kathmandu GMT +5:45",
    },
    {
      offset: "GMT+5:30",
      name: "Calcutta, Chennai, Mumbai, New Delhi GMT +5:30",
    },
    {
      offset: "GMT+5",
      name: "Islamabad, Tashkent, Yekaterinburg GMT +5",
    },
    {
      offset: "GMT+4:30",
      name: "Kabul GMT +4:30",
    },
    {
      offset: "GMT+4",
      name: "Baku GMT +4",
    },
    {
      offset: "GMT+4",
      name: "Samara, Tbilisi, Yerevan GMT +4",
    },
    {
      offset: "GMT+4",
      name: "Abu Dhabi, Muscat GMT +4",
    },
    {
      offset: "GMT+3:30",
      name: "Tehran GMT +3:30",
    },
    {
      offset: "GMT+3",
      name: "Baghdad, Kuwait, Riyadh GMT +3",
    },
    {
      offset: "GMT+3",
      name: "Jerusalem, Tel Aviv, Nairobi GMT +3",
    },
    {
      offset: "GMT+2",
      name: "Cairo, Harare GMT +2",
    },
    {
      offset: "GMT+2",
      name: "Cape Town, Kigali, Lusaka, Maputo, Tripoli GMT +2",
    },
    {
      offset: "GMT+1",
      name: "Ndjamena, Kinshasa, West Central Africa GMT +1",
    },
    {
      offset: "GMT+0",
      name: "Ghana, Monrovia GMT +0",
    },
    {
      offset: "GMT-1",
      name: "Praia, Cabo Verde GMT -1",
    },
    {
      offset: "GMT+0",
      name: "Azores GMT +0",
    },
    {
      offset: "GMT-10:30",
      name: "Taiohae, Marquesas Islands GMT -10:30",
    },
    {
      offset: "GMT-11",
      name: "Midway, Necker Island, Pago Pago GMT -11",
    },
    {
      offset: "GMT+12",
      name: "Kamchatka, Bilbino, Pevek, Marshall Islands GMT +12",
    },
    {
      offset: "GMT+12",
      name: "Fiji GMT +12",
    },
    {
      offset: "GMT+12:45",
      name: "Chatham Islands GMT +12:45",
    },
    {
      offset: "GMT+13",
      name: "Nukualofa GMT +13",
    },
    {
      offset: "GMT+13",
      name: "Apia GMT +13",
    },
    {
      offset: "GMT+14",
      name: "Kiritimati GMT +14",
    },
    {
      offset: "GMT+0",
      name: "UTC",
    },
    {
      offset: "GMT-3",
      name: "Amapa, Montevideo, Rio Grande do Norte GMT -3",
    },
    {
      offset: "GMT+2",
      name: "Johannesburg, Pretoria GMT +2",
    },
  ];
};


exports.formatDate = function(date) {
  let datePart = [
    date.getMonth() + 1,
    date.getDate(),
    date.getFullYear()
  ].map((n, i) => n.toString().padStart(i === 2 ? 4 : 2, "0")).join("/");
  let timePart = [
    date.getHours(),
    date.getMinutes(),
    date.getSeconds()
  ].map((n, i) => n.toString().padStart(2, "0")).join(":");
  return datePart + " " + timePart;
}