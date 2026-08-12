export interface Song {
  title: string;
  artist: string;
  artwork: string;
  audio?: string;
  duration?: string;
}

export interface Playlist {
  id: string;
  title: string;
  name: string;
  slug: string;
  description: string;
  tagline: string;
  background: string;
  image: string;
  accentColor: string;
  accentColorRGB: string;
  song: Song;
  tracks: Track[];
  logo?: string;
  spotifyUrl?: string;
}

export interface Track {
  id: string;
  title: string;
  artist: string;
  duration: string;
  audioSrc?: string;
  artwork?: string;
}

export const playlists: Playlist[] = [
  {
    "id": "bus-driver",
    "title": "BUS DRIVER",
    "name": "BUS DRIVER",
    "slug": "bus-driver",
    "description": "Dusty roads & golden sunsets",
    "tagline": "Dusty roads & golden sunsets",
    "background": "/image/bg/BusWala_img.png",
    "image": "/image/bg/BusWala_img.png",
    "logo": "/image/logo/Bus_Driver_logo.png",
    "accentColor": "#C4956A",
    "accentColorRGB": "196, 149, 106",
    "song": {
      "title": "Aapke Pyaar Mein Hum",
      "artist": "BUS DRIVER",
      "artwork": "/image/artwork/bus-driver-1.jpg",
      "audio": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bus%20Driver%20Playlist/Aapke%20Pyaar%20Mein%20Hum_spotdown.org.mp3",
      "duration": "4:00"
    },
    "tracks": [
      {
        "id": "bus-driver-1",
        "title": "Aapke Pyaar Mein Hum",
        "artist": "BUS DRIVER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bus%20Driver%20Playlist/Aapke%20Pyaar%20Mein%20Hum_spotdown.org.mp3",
        "artwork": "/image/artwork/bus-driver-1.jpg"
      },
      {
        "id": "bus-driver-2",
        "title": "Aate Jate Khoobsurat Awara",
        "artist": "BUS DRIVER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bus%20Driver%20Playlist/Aate%20Jate%20Khoobsurat%20Awara_spotdown.org.mp3",
        "artwork": "/image/artwork/bus-driver-2.jpg"
      },
      {
        "id": "bus-driver-3",
        "title": "Ab Tere Dil Mein To",
        "artist": "BUS DRIVER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bus%20Driver%20Playlist/Ab%20Tere%20Dil%20Mein%20To_spotdown.org.mp3",
        "artwork": "/image/artwork/bus-driver-3.jpg"
      },
      {
        "id": "bus-driver-4",
        "title": "Ae Mere Humsafar",
        "artist": "BUS DRIVER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bus%20Driver%20Playlist/Ae%20Mere%20Humsafar_spotdown.org.mp3",
        "artwork": "/image/artwork/bus-driver-4.jpg"
      },
      {
        "id": "bus-driver-5",
        "title": "Aisi Deewangi",
        "artist": "BUS DRIVER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bus%20Driver%20Playlist/Aisi%20Deewangi%20(From%20_Deewana_)_spotdown.org.mp3",
        "artwork": "/image/artwork/bus-driver-5.jpg"
      },
      {
        "id": "bus-driver-6",
        "title": "Barsaat Ke Mausam Mein",
        "artist": "BUS DRIVER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bus%20Driver%20Playlist/Barsaat%20Ke%20Mausam%20Mein_spotdown.org.mp3",
        "artwork": "/image/artwork/bus-driver-6.jpg"
      },
      {
        "id": "bus-driver-7",
        "title": "Chand Se Parda",
        "artist": "BUS DRIVER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bus%20Driver%20Playlist/Chand%20Se%20Parda_spotdown.org.mp3",
        "artwork": "/image/artwork/bus-driver-7.jpg"
      },
      {
        "id": "bus-driver-8",
        "title": "Chori Chori Dil Tera",
        "artist": "BUS DRIVER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bus%20Driver%20Playlist/Chori%20Chori%20Dil%20Tera_spotdown.org.mp3",
        "artwork": "/image/artwork/bus-driver-8.jpg"
      },
      {
        "id": "bus-driver-9",
        "title": "Dheere - Dheere - Dheere",
        "artist": "BUS DRIVER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bus%20Driver%20Playlist/Dheere%20-%20Dheere%20-%20Dheere_spotdown.org.mp3",
        "artwork": "/image/artwork/bus-driver-9.jpg"
      },
      {
        "id": "bus-driver-10",
        "title": "Dil Cheer Ke Dekh",
        "artist": "BUS DRIVER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bus%20Driver%20Playlist/Dil%20Cheer%20Ke%20Dekh_spotdown.org.mp3",
        "artwork": "/image/artwork/bus-driver-10.jpg"
      },
      {
        "id": "bus-driver-11",
        "title": "Dil Ka Aalam",
        "artist": "BUS DRIVER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bus%20Driver%20Playlist/Dil%20Ka%20Aalam%20(From%20_Aashiqui_)_spotdown.org.mp3",
        "artwork": "/image/artwork/bus-driver-11.jpg"
      },
      {
        "id": "bus-driver-12",
        "title": "Dil Kehta Hai",
        "artist": "BUS DRIVER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bus%20Driver%20Playlist/Dil%20Kehta%20Hai%20(From%20_Akele%20Hum%20Akele%20Tum_)_spotdown.org.mp3",
        "artwork": "/image/artwork/bus-driver-12.jpg"
      },
      {
        "id": "bus-driver-13",
        "title": "Dilbar Mere",
        "artist": "BUS DRIVER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bus%20Driver%20Playlist/Dilbar%20Mere%20-%20From%20_Satte%20Pe%20Satta__spotdown.org.mp3",
        "artwork": "/image/artwork/bus-driver-13.jpg"
      },
      {
        "id": "bus-driver-14",
        "title": "Ding Dong",
        "artist": "BUS DRIVER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bus%20Driver%20Playlist/Ding%20Dong_spotdown.org.mp3",
        "artwork": "/image/artwork/bus-driver-14.jpg"
      },
      {
        "id": "bus-driver-15",
        "title": "Hum Laakh Chupaye",
        "artist": "BUS DRIVER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bus%20Driver%20Playlist/Hum%20Laakh%20Chupaye_spotdown.org.mp3",
        "artwork": "/image/artwork/bus-driver-15.jpg"
      },
      {
        "id": "bus-driver-16",
        "title": "Hum Yaar Hai Tumhare",
        "artist": "BUS DRIVER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bus%20Driver%20Playlist/Hum%20Yaar%20Hai%20Tumhare_spotdown.org.mp3",
        "artwork": "/image/artwork/bus-driver-16.jpg"
      },
      {
        "id": "bus-driver-17",
        "title": "Humko Deewana Kar Gaye",
        "artist": "BUS DRIVER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bus%20Driver%20Playlist/Humko%20Deewana%20Kar%20Gaye_spotdown.org.mp3",
        "artwork": "/image/artwork/bus-driver-17.jpg"
      },
      {
        "id": "bus-driver-18",
        "title": "Humko Sirf Tumse",
        "artist": "BUS DRIVER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bus%20Driver%20Playlist/Humko%20Sirf%20Tumse_spotdown.org.mp3",
        "artwork": "/image/artwork/bus-driver-18.jpg"
      },
      {
        "id": "bus-driver-19",
        "title": "Is Pyar Se Meri Taraf Na Dekho - Duet Version",
        "artist": "BUS DRIVER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bus%20Driver%20Playlist/Is%20Pyar%20Se%20Meri%20Taraf%20Na%20Dekho%20-%20Duet%20Version_spotdown.org.mp3",
        "artwork": "/image/artwork/bus-driver-19.jpg"
      },
      {
        "id": "bus-driver-20",
        "title": "Is Tarah Aashiqui Ka - Kumar Sanu Version",
        "artist": "BUS DRIVER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bus%20Driver%20Playlist/Is%20Tarah%20Aashiqui%20Ka%20-%20Kumar%20Sanu%20Version_spotdown.org.mp3",
        "artwork": "/image/artwork/bus-driver-20.jpg"
      },
      {
        "id": "bus-driver-21",
        "title": "Jo Bhi Kasmein",
        "artist": "BUS DRIVER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bus%20Driver%20Playlist/Jo%20Bhi%20Kasmein_spotdown.org.mp3",
        "artwork": "/image/artwork/bus-driver-21.jpg"
      },
      {
        "id": "bus-driver-22",
        "title": "Kahin Mujhe Pyar Hua Toh Nahin",
        "artist": "BUS DRIVER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bus%20Driver%20Playlist/Kahin%20Mujhe%20Pyar%20Hua%20Toh%20Nahin_spotdown.org.mp3",
        "artwork": "/image/artwork/bus-driver-22.jpg"
      },
      {
        "id": "bus-driver-23",
        "title": "Kitna Haseen Chehra",
        "artist": "BUS DRIVER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bus%20Driver%20Playlist/Kitna%20Haseen%20Chehra%20(From%20_Dilwale_)_spotdown.org.mp3",
        "artwork": "/image/artwork/bus-driver-23.jpg"
      },
      {
        "id": "bus-driver-24",
        "title": "Kyon Ki Itna Pyar",
        "artist": "BUS DRIVER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bus%20Driver%20Playlist/Kyon%20Ki%20Itna%20Pyar_spotdown.org.mp3",
        "artwork": "/image/artwork/bus-driver-24.jpg"
      },
      {
        "id": "bus-driver-25",
        "title": "Laal Dupatta",
        "artist": "BUS DRIVER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bus%20Driver%20Playlist/Laal%20Dupatta_spotdown.org.mp3",
        "artwork": "/image/artwork/bus-driver-25.jpg"
      },
      {
        "id": "bus-driver-26",
        "title": "Love Tujhe Love Main Karta",
        "artist": "BUS DRIVER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bus%20Driver%20Playlist/Love%20Tujhe%20Love%20Main%20Karta_spotdown.org.mp3",
        "artwork": "/image/artwork/bus-driver-26.jpg"
      },
      {
        "id": "bus-driver-27",
        "title": "Main Agar Saamne",
        "artist": "BUS DRIVER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bus%20Driver%20Playlist/Main%20Agar%20Saamne_spotdown.org.mp3",
        "artwork": "/image/artwork/bus-driver-27.jpg"
      },
      {
        "id": "bus-driver-28",
        "title": "Meri Mehbooba",
        "artist": "BUS DRIVER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bus%20Driver%20Playlist/Meri%20Mehbooba_spotdown.org.mp3",
        "artwork": "/image/artwork/bus-driver-28.jpg"
      },
      {
        "id": "bus-driver-29",
        "title": "Mujhe Haq Hai",
        "artist": "BUS DRIVER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bus%20Driver%20Playlist/Mujhe%20Haq%20Hai_spotdown.org.mp3",
        "artwork": "/image/artwork/bus-driver-29.jpg"
      },
      {
        "id": "bus-driver-30",
        "title": "Mujhse Mohabbat Ka",
        "artist": "BUS DRIVER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bus%20Driver%20Playlist/Mujhse%20Mohabbat%20Ka_spotdown.org.mp3",
        "artwork": "/image/artwork/bus-driver-30.jpg"
      },
      {
        "id": "bus-driver-31",
        "title": "Nahin Yeh Ho Nahin Sakta",
        "artist": "BUS DRIVER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bus%20Driver%20Playlist/Nahin%20Yeh%20Ho%20Nahin%20Sakta_spotdown.org.mp3",
        "artwork": "/image/artwork/bus-driver-31.jpg"
      },
      {
        "id": "bus-driver-32",
        "title": "Neele Neele Ambar Par - Male Version",
        "artist": "BUS DRIVER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bus%20Driver%20Playlist/Neele%20Neele%20Ambar%20Par%20-%20Male%20Version_spotdown.org.mp3",
        "artwork": "/image/artwork/bus-driver-32.jpg"
      },
      {
        "id": "bus-driver-33",
        "title": "O Dil Tod Ke Hansti Ho Mera",
        "artist": "BUS DRIVER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bus%20Driver%20Playlist/O%20Dil%20Tod%20Ke%20Hansti%20Ho%20Mera_spotdown.org.mp3",
        "artwork": "/image/artwork/bus-driver-33.jpg"
      },
      {
        "id": "bus-driver-34",
        "title": "O Mere Dil Ke Chain",
        "artist": "BUS DRIVER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bus%20Driver%20Playlist/O%20Mere%20Dil%20Ke%20Chain_spotdown.org.mp3",
        "artwork": "/image/artwork/bus-driver-34.jpg"
      },
      {
        "id": "bus-driver-35",
        "title": "Pehli Pehli Baar Mohabbat Ki Hai",
        "artist": "BUS DRIVER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bus%20Driver%20Playlist/Pehli%20Pehli%20Baar%20Mohabbat%20Ki%20Hai%20(From%20_Sirf%20Tum_)_spotdown.org.mp3",
        "artwork": "/image/artwork/bus-driver-35.jpg"
      },
      {
        "id": "bus-driver-36",
        "title": "Pucho Zara Pucho",
        "artist": "BUS DRIVER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bus%20Driver%20Playlist/Pucho%20Zara%20Pucho_spotdown.org.mp3",
        "artwork": "/image/artwork/bus-driver-36.jpg"
      },
      {
        "id": "bus-driver-37",
        "title": "Pyaar Se Pyar Hum",
        "artist": "BUS DRIVER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bus%20Driver%20Playlist/Pyaar%20Se%20Pyar%20Hum_spotdown.org.mp3",
        "artwork": "/image/artwork/bus-driver-37.jpg"
      },
      {
        "id": "bus-driver-38",
        "title": "Raah Mein Unse Mulaqat",
        "artist": "BUS DRIVER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bus%20Driver%20Playlist/Raah%20Mein%20Unse%20Mulaqat_spotdown.org.mp3",
        "artwork": "/image/artwork/bus-driver-38.jpg"
      },
      {
        "id": "bus-driver-39",
        "title": "Saaton Janam Main Tere",
        "artist": "BUS DRIVER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bus%20Driver%20Playlist/Saaton%20Janam%20Main%20Tere_spotdown.org.mp3",
        "artwork": "/image/artwork/bus-driver-39.jpg"
      },
      {
        "id": "bus-driver-40",
        "title": "Sab Kuchh Bhula Diya (Female)",
        "artist": "BUS DRIVER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bus%20Driver%20Playlist/Sab%20Kuchh%20Bhula%20Diya%20(Female)_spotdown.org.mp3",
        "artwork": "/image/artwork/bus-driver-40.jpg"
      },
      {
        "id": "bus-driver-41",
        "title": "Sona Kitna Sona Hai",
        "artist": "BUS DRIVER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bus%20Driver%20Playlist/Sona%20Kitna%20Sona%20Hai_spotdown.org.mp3",
        "artwork": "/image/artwork/bus-driver-41.jpg"
      },
      {
        "id": "bus-driver-42",
        "title": "Taaron Ka Chamakta",
        "artist": "BUS DRIVER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bus%20Driver%20Playlist/Taaron%20Ka%20Chamakta_spotdown.org.mp3",
        "artwork": "/image/artwork/bus-driver-42.jpg"
      },
      {
        "id": "bus-driver-43",
        "title": "Tere Dar Par Sanam - Male Version (1)",
        "artist": "BUS DRIVER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bus%20Driver%20Playlist/Tere%20Dar%20Par%20Sanam%20-%20Male%20Version_spotdown.org%20(1).mp3",
        "artwork": "/image/artwork/bus-driver-43.jpg"
      },
      {
        "id": "bus-driver-44",
        "title": "Tere Dar Par Sanam - Male Version",
        "artist": "BUS DRIVER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bus%20Driver%20Playlist/Tere%20Dar%20Par%20Sanam%20-%20Male%20Version_spotdown.org.mp3",
        "artwork": "/image/artwork/bus-driver-44.jpg"
      },
      {
        "id": "bus-driver-45",
        "title": "Tu Jo Hans Hans Ke",
        "artist": "BUS DRIVER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bus%20Driver%20Playlist/Tu%20Jo%20Hans%20Hans%20Ke%20-%20From%20_Raja%20Bhaiya__spotdown.org.mp3",
        "artwork": "/image/artwork/bus-driver-45.jpg"
      },
      {
        "id": "bus-driver-46",
        "title": "Tumhein Apna Banane Ki Kasam Khai Hai",
        "artist": "BUS DRIVER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bus%20Driver%20Playlist/Tumhein%20Apna%20Banane%20Ki%20Kasam%20Khai%20Hai_spotdown.org.mp3",
        "artwork": "/image/artwork/bus-driver-46.jpg"
      },
      {
        "id": "bus-driver-47",
        "title": "Tumhein Dekhen Meri Aankhen",
        "artist": "BUS DRIVER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bus%20Driver%20Playlist/Tumhein%20Dekhen%20Meri%20Aankhen_spotdown.org.mp3",
        "artwork": "/image/artwork/bus-driver-47.jpg"
      },
      {
        "id": "bus-driver-48",
        "title": "Tumsa Koi Pyaara",
        "artist": "BUS DRIVER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bus%20Driver%20Playlist/Tumsa%20Koi%20Pyaara_spotdown.org.mp3",
        "artwork": "/image/artwork/bus-driver-48.jpg"
      },
      {
        "id": "bus-driver-49",
        "title": "Tumse Milne Ki Tamanna Hai",
        "artist": "BUS DRIVER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bus%20Driver%20Playlist/Tumse%20Milne%20Ki%20Tamanna%20Hai_spotdown.org.mp3",
        "artwork": "/image/artwork/bus-driver-49.jpg"
      },
      {
        "id": "bus-driver-50",
        "title": "Tumse Milne Ko Dil",
        "artist": "BUS DRIVER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bus%20Driver%20Playlist/Tumse%20Milne%20Ko%20Dil_spotdown.org.mp3",
        "artwork": "/image/artwork/bus-driver-50.jpg"
      },
      {
        "id": "bus-driver-51",
        "title": "Woh Ladki Bahut Yaad Aati",
        "artist": "BUS DRIVER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bus%20Driver%20Playlist/Woh%20Ladki%20Bahut%20Yaad%20Aati_spotdown.org.mp3",
        "artwork": "/image/artwork/bus-driver-51.jpg"
      }
    ]
  },
  {
    "id": "salon",
    "title": "KAMLESH NAYI",
    "name": "KAMLESH NAYI",
    "slug": "salon",
    "description": "Fresh fades & smooth cuts",
    "tagline": "Fresh fades & smooth cuts",
    "background": "/image/bg/Indian_Saloon_img.png",
    "image": "/image/bg/Indian_Saloon_img.png",
    "logo": "/image/logo/Kamlesh_nayi.png",
    "accentColor": "#8B3A3A",
    "accentColorRGB": "139, 58, 58",
    "song": {
      "title": "Aankhein Khuli",
      "artist": "KAMLESH NAYI",
      "artwork": "/image/artwork/salon-1.jpg",
      "audio": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Aankhein%20Khuli_spotdown.org.mp3",
      "duration": "4:00"
    },
    "tracks": [
      {
        "id": "salon-1",
        "title": "Aankhein Khuli",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Aankhein%20Khuli_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-1.jpg"
      },
      {
        "id": "salon-2",
        "title": "Aaye Ho Meri Zindagi Mein - Male Version",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Aaye%20Ho%20Meri%20Zindagi%20Mein%20-%20Male%20Version_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-2.jpg"
      },
      {
        "id": "salon-3",
        "title": "Agar Tum Mil Jao",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Agar%20Tum%20Mil%20Jao_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-3.jpg"
      },
      {
        "id": "salon-4",
        "title": "Akela Hai Mr. Khiladi",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Akela%20Hai%20Mr.%20Khiladi_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-4.jpg"
      },
      {
        "id": "salon-5",
        "title": "Akhiyaan Milaoon Kabhi",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Akhiyaan%20Milaoon%20Kabhi_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-5.jpg"
      },
      {
        "id": "salon-6",
        "title": "Banthan Ke",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Banthan%20Ke_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-6.jpg"
      },
      {
        "id": "salon-7",
        "title": "Bholi Si Surat",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Bholi%20Si%20Surat_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-7.jpg"
      },
      {
        "id": "salon-8",
        "title": "Bole Chudiyan",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Bole%20Chudiyan_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-8.jpg"
      },
      {
        "id": "salon-9",
        "title": "Chaaha Hai Tujhko",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Chaaha%20Hai%20Tujhko_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-9.jpg"
      },
      {
        "id": "salon-10",
        "title": "Chain Aap Ko",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Chain%20Aap%20Ko_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-10.jpg"
      },
      {
        "id": "salon-11",
        "title": "Chand Chhupa Badal Mein",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Chand%20Chhupa%20Badal%20Mein_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-11.jpg"
      },
      {
        "id": "salon-12",
        "title": "Chand Sitare",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Chand%20Sitare_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-12.jpg"
      },
      {
        "id": "salon-13",
        "title": "Chori Chori Dil Tera",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Chori%20Chori%20Dil%20Tera_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-13.jpg"
      },
      {
        "id": "salon-14",
        "title": "Chunnari Chunnari",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Chunnari%20Chunnari_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-14.jpg"
      },
      {
        "id": "salon-15",
        "title": "Chura Ke Dil Mera",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Chura%20Ke%20Dil%20Mera_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-15.jpg"
      },
      {
        "id": "salon-16",
        "title": "Dard Karaara",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Dard%20Karaara_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-16.jpg"
      },
      {
        "id": "salon-17",
        "title": "Dekhne Walon Ne - From ''Chori Chori Chupke Chupke''",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Dekhne%20Walon%20Ne%20-%20From%20''Chori%20Chori%20Chupke%20Chupke''_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-17.jpg"
      },
      {
        "id": "salon-18",
        "title": "Dholna",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Dholna_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-18.jpg"
      },
      {
        "id": "salon-19",
        "title": "Dil Jaane Jigar Tujh Pe",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Dil%20Jaane%20Jigar%20Tujh%20Pe_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-19.jpg"
      },
      {
        "id": "salon-20",
        "title": "Dil Ke Badle Sanam",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Dil%20Ke%20Badle%20Sanam_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-20.jpg"
      },
      {
        "id": "salon-21",
        "title": "Dil Tod Aaya",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Dil%20Tod%20Aaya_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-21.jpg"
      },
      {
        "id": "salon-22",
        "title": "Dil Tote Tote Ho Gaya",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Dil%20Tote%20Tote%20Ho%20Gaya_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-22.jpg"
      },
      {
        "id": "salon-23",
        "title": "Ek Dilruba Hai",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Ek%20Dilruba%20Hai_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-23.jpg"
      },
      {
        "id": "salon-24",
        "title": "Ek Din Aap",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Ek%20Din%20Aap_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-24.jpg"
      },
      {
        "id": "salon-25",
        "title": "Ek Ladki Chahiye",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Ek%20Ladki%20Chahiye_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-25.jpg"
      },
      {
        "id": "salon-26",
        "title": "Ek Ladki Ko Dekha",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Ek%20Ladki%20Ko%20Dekha_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-26.jpg"
      },
      {
        "id": "salon-27",
        "title": "Gup Chup Gup Chup",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Gup%20Chup%20Gup%20Chup_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-27.jpg"
      },
      {
        "id": "salon-28",
        "title": "Hai Sama Pyar Ka",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Hai%20Sama%20Pyar%20Ka_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-28.jpg"
      },
      {
        "id": "salon-29",
        "title": "Hamein Tumse Hua Pyar",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Hamein%20Tumse%20Hua%20Pyar_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-29.jpg"
      },
      {
        "id": "salon-30",
        "title": "Hawa Hawai",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Hawa%20Hawai_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-30.jpg"
      },
      {
        "id": "salon-31",
        "title": "Hum to Dil Se Haare",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Hum%20to%20Dil%20Se%20Haare%20(From%20_Josh_)_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-31.jpg"
      },
      {
        "id": "salon-32",
        "title": "Humko Humise Chura Lo",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Humko%20Humise%20Chura%20Lo_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-32.jpg"
      },
      {
        "id": "salon-33",
        "title": "Humko Tumse Pyaar Hai",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Humko%20Tumse%20Pyaar%20Hai_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-33.jpg"
      },
      {
        "id": "salon-34",
        "title": "Ishq Sona Hai",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Ishq%20Sona%20Hai_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-34.jpg"
      },
      {
        "id": "salon-35",
        "title": "Jaadu Teri Nazar",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Jaadu%20Teri%20Nazar_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-35.jpg"
      },
      {
        "id": "salon-36",
        "title": "Jhanjharia - Male Version",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Jhanjharia%20-%20Male%20Version_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-36.jpg"
      },
      {
        "id": "salon-37",
        "title": "Kaho Naa Pyaar Hai - Duet Version",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Kaho%20Naa%20Pyaar%20Hai%20-%20Duet%20Version_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-37.jpg"
      },
      {
        "id": "salon-38",
        "title": "Koi Ladki Hai",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Koi%20Ladki%20Hai_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-38.jpg"
      },
      {
        "id": "salon-39",
        "title": "Koi Mil Gaya",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Koi%20Mil%20Gaya_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-39.jpg"
      },
      {
        "id": "salon-40",
        "title": "Koyal Si Teri Boli",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Koyal%20Si%20Teri%20Boli_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-40.jpg"
      },
      {
        "id": "salon-41",
        "title": "Kuch Kuch Hota Hai",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Kuch%20Kuch%20Hota%20Hai_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-41.jpg"
      },
      {
        "id": "salon-42",
        "title": "Main Jat Yamla Pagla Diwana",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Main%20Jat%20Yamla%20Pagla%20Diwana_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-42.jpg"
      },
      {
        "id": "salon-43",
        "title": "Main Koi Aisa Geet Gaoon",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Main%20Koi%20Aisa%20Geet%20Gaoon_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-43.jpg"
      },
      {
        "id": "salon-44",
        "title": "Main Toh Raste Se Ja Raha Tha",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Main%20Toh%20Raste%20Se%20Ja%20Raha%20Tha_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-44.jpg"
      },
      {
        "id": "salon-45",
        "title": "Main Yahaan Hoon",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Main%20Yahaan%20Hoon_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-45.jpg"
      },
      {
        "id": "salon-46",
        "title": "Maine Payal Hai Chhankai",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Maine%20Payal%20Hai%20Chhankai_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-46.jpg"
      },
      {
        "id": "salon-47",
        "title": "Mehndi Hai Rachnewali",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Mehndi%20Hai%20Rachnewali_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-47.jpg"
      },
      {
        "id": "salon-48",
        "title": "Mehndi Laga Ke Rakhna",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Mehndi%20Laga%20Ke%20Rakhna_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-48.jpg"
      },
      {
        "id": "salon-49",
        "title": "Mere Khwabon Mein",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Mere%20Khwabon%20Mein_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-49.jpg"
      },
      {
        "id": "salon-50",
        "title": "Mujhse Shaadi Karogi",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Mujhse%20Shaadi%20Karogi_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-50.jpg"
      },
      {
        "id": "salon-51",
        "title": "My Name Is Lakhan",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/My%20Name%20Is%20Lakhan_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-51.jpg"
      },
      {
        "id": "salon-52",
        "title": "Neend Churayee Meri",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Neend%20Churayee%20Meri_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-52.jpg"
      },
      {
        "id": "salon-53",
        "title": "O Jaana Na Jaana, Pt. 1",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/O%20Jaana%20Na%20Jaana%2C%20Pt.%201_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-53.jpg"
      },
      {
        "id": "salon-54",
        "title": "O Jaana Yeh Maana, Pt. 2",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/O%20Jaana%20Yeh%20Maana%2C%20Pt.%202_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-54.jpg"
      },
      {
        "id": "salon-55",
        "title": "O O Jaane Jaana",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/O%20O%20Jaane%20Jaana_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-55.jpg"
      },
      {
        "id": "salon-56",
        "title": "Ole Ole",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Ole%20Ole_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-56.jpg"
      },
      {
        "id": "salon-57",
        "title": "Oonchi Hai Building",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Oonchi%20Hai%20Building_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-57.jpg"
      },
      {
        "id": "salon-58",
        "title": "Pehla Nasha",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Pehla%20Nasha_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-58.jpg"
      },
      {
        "id": "salon-59",
        "title": "Rab Kare",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Rab%20Kare_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-59.jpg"
      },
      {
        "id": "salon-60",
        "title": "Saajanji Ghar Aaye",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Saajanji%20Ghar%20Aaye_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-60.jpg"
      },
      {
        "id": "salon-61",
        "title": "Saathiya",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Saathiya_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-61.jpg"
      },
      {
        "id": "salon-62",
        "title": "Sajan Sajan Teri Dulhan",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Sajan%20Sajan%20Teri%20Dulhan_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-62.jpg"
      },
      {
        "id": "salon-63",
        "title": "Sajan Tumse Pyar",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Sajan%20Tumse%20Pyar_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-63.jpg"
      },
      {
        "id": "salon-64",
        "title": "Salaam-E-Ishq",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Salaam-E-Ishq_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-64.jpg"
      },
      {
        "id": "salon-65",
        "title": "Sapne Mein",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Sapne%20Mein_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-65.jpg"
      },
      {
        "id": "salon-66",
        "title": "Say  Shava Shava",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Say%20_Shava%20Shava__spotdown.org.mp3",
        "artwork": "/image/artwork/salon-66.jpg"
      },
      {
        "id": "salon-67",
        "title": "Suraj Hua Maddham",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Suraj%20Hua%20Maddham_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-67.jpg"
      },
      {
        "id": "salon-68",
        "title": "Tan Tana Tan Tan",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Tan%20Tana%20Tan%20Tan_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-68.jpg"
      },
      {
        "id": "salon-69",
        "title": "Tauba Tumhare Ishare",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Tauba%20Tumhare%20Ishare_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-69.jpg"
      },
      {
        "id": "salon-70",
        "title": "Tera Mera Pyar",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Tera%20Mera%20Pyar_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-70.jpg"
      },
      {
        "id": "salon-71",
        "title": "Teri Chunnariya",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Teri%20Chunnariya_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-71.jpg"
      },
      {
        "id": "salon-72",
        "title": "Thoda Sa Pyar Hua Hai",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Thoda%20Sa%20Pyar%20Hua%20Hai_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-72.jpg"
      },
      {
        "id": "salon-73",
        "title": "Too Cheez Badi Hain",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Too%20Cheez%20Badi%20Hain_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-73.jpg"
      },
      {
        "id": "salon-74",
        "title": "Tu Mile Dil Khile - Kumar Sanu",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Tu%20Mile%20Dil%20Khile%20-%20Kumar%20Sanu_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-74.jpg"
      },
      {
        "id": "salon-75",
        "title": "Tujhe Aksa Beach Ghuma Doon",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Tujhe%20Aksa%20Beach%20Ghuma%20Doon_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-75.jpg"
      },
      {
        "id": "salon-76",
        "title": "Tujhe Dekha To",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Tujhe%20Dekha%20To_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-76.jpg"
      },
      {
        "id": "salon-77",
        "title": "Tujhko Na Dekhun",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Tujhko%20Na%20Dekhun_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-77.jpg"
      },
      {
        "id": "salon-78",
        "title": "Tum Hi Hamari Ho Manzil My Love",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Tum%20Hi%20Hamari%20Ho%20Manzil%20My%20Love_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-78.jpg"
      },
      {
        "id": "salon-79",
        "title": "Tum Par Hum Hai Atke Yaara",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Tum%20Par%20Hum%20Hai%20Atke%20Yaara_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-79.jpg"
      },
      {
        "id": "salon-80",
        "title": "Woh Ladki Jo",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Woh%20Ladki%20Jo_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-80.jpg"
      },
      {
        "id": "salon-81",
        "title": "Yaad Piya Ki Aane Lagi",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Yaad%20Piya%20Ki%20Aane%20Lagi%20-%20From%20_Pyaar%20Koi%20Khel%20Nahin__spotdown.org.mp3",
        "artwork": "/image/artwork/salon-81.jpg"
      },
      {
        "id": "salon-82",
        "title": "Yeh Dil Aashiqana",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Yeh%20Dil%20Aashiqana_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-82.jpg"
      },
      {
        "id": "salon-83",
        "title": "Yeh Ladka Hai Allah",
        "artist": "KAMLESH NAYI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Kamlesh%20nayi/Yeh%20Ladka%20Hai%20Allah_spotdown.org.mp3",
        "artwork": "/image/artwork/salon-83.jpg"
      }
    ]
  },
  {
    "id": "gym",
    "title": "PARTY",
    "name": "PARTY",
    "slug": "gym",
    "description": "High energy party anthems & dance beats",
    "tagline": "High energy party anthems & dance beats",
    "background": "/image/bg/Party.png",
    "image": "/image/bg/Party.png",
    "logo": "/image/logo/party logo.png",
    "accentColor": "#D500F9",
    "accentColorRGB": "213, 0, 249",
    "song": {
      "title": "Aankh Marey",
      "artist": "PARTY",
      "artwork": "/image/artwork/gym-1.jpg",
      "audio": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/PARTY/Aankh%20Marey%20(From%20_Simmba_)_spotdown.org.mp3",
      "duration": "4:00"
    },
    "tracks": [
      {
        "id": "gym-1",
        "title": "Aankh Marey",
        "artist": "PARTY",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/PARTY/Aankh%20Marey%20(From%20_Simmba_)_spotdown.org.mp3",
        "artwork": "/image/artwork/gym-1.jpg"
      },
      {
        "id": "gym-2",
        "title": "Ainvayi Ainvayi",
        "artist": "PARTY",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/PARTY/Ainvayi%20Ainvayi_spotdown.org.mp3",
        "artwork": "/image/artwork/gym-2.jpg"
      },
      {
        "id": "gym-3",
        "title": "Baaki Baatein Peene Baad (Shots) (feat. Badshah)",
        "artist": "PARTY",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/PARTY/Baaki%20Baatein%20Peene%20Baad%20(Shots)%20(feat.%20Badshah)_spotdown.org.mp3",
        "artwork": "/image/artwork/gym-3.jpg"
      },
      {
        "id": "gym-4",
        "title": "Baby Doll",
        "artist": "PARTY",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/PARTY/Baby%20Doll_spotdown.org.mp3",
        "artwork": "/image/artwork/gym-4.jpg"
      },
      {
        "id": "gym-5",
        "title": "Badtameez Dil",
        "artist": "PARTY",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/PARTY/Badtameez%20Dil_spotdown.org.mp3",
        "artwork": "/image/artwork/gym-5.jpg"
      },
      {
        "id": "gym-6",
        "title": "Bom Diggy Diggy",
        "artist": "PARTY",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/PARTY/Bom%20Diggy%20Diggy_spotdown.org.mp3",
        "artwork": "/image/artwork/gym-6.jpg"
      },
      {
        "id": "gym-7",
        "title": "Buzz (feat. Badshah)",
        "artist": "PARTY",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/PARTY/Buzz%20(feat.%20Badshah)_spotdown.org.mp3",
        "artwork": "/image/artwork/gym-7.jpg"
      },
      {
        "id": "gym-8",
        "title": "Chammak Challo",
        "artist": "PARTY",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/PARTY/Chammak%20Challo_spotdown.org.mp3",
        "artwork": "/image/artwork/gym-8.jpg"
      },
      {
        "id": "gym-9",
        "title": "Chhote Chhote Peg",
        "artist": "PARTY",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/PARTY/Chhote%20Chhote%20Peg_spotdown.org.mp3",
        "artwork": "/image/artwork/gym-9.jpg"
      },
      {
        "id": "gym-10",
        "title": "Chikni Chameli",
        "artist": "PARTY",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/PARTY/Chikni%20Chameli_spotdown.org.mp3",
        "artwork": "/image/artwork/gym-10.jpg"
      },
      {
        "id": "gym-11",
        "title": "Chogada",
        "artist": "PARTY",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/PARTY/Chogada_spotdown.org.mp3",
        "artwork": "/image/artwork/gym-11.jpg"
      },
      {
        "id": "gym-12",
        "title": "Coca Cola",
        "artist": "PARTY",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/PARTY/Coca%20Cola%20(From%20_Luka%20Chuppi_)_spotdown.org.mp3",
        "artwork": "/image/artwork/gym-12.jpg"
      },
      {
        "id": "gym-13",
        "title": "Dangal",
        "artist": "PARTY",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/PARTY/Dangal_spotdown.org.mp3",
        "artwork": "/image/artwork/gym-13.jpg"
      },
      {
        "id": "gym-14",
        "title": "Dhurandhar - Title Track",
        "artist": "PARTY",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/PARTY/Dhurandhar%20-%20Title%20Track%20(From%20_Dhurandhar_)_spotdown.org.mp3",
        "artwork": "/image/artwork/gym-14.jpg"
      },
      {
        "id": "gym-15",
        "title": "Dhurandhar The Revenge - Aari Aari",
        "artist": "PARTY",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/PARTY/Dhurandhar%20The%20Revenge%20-%20Aari%20Aari%20(From%20_Dhurandhar%20The%20Revenge_)_spotdown.org.mp3",
        "artwork": "/image/artwork/gym-15.jpg"
      },
      {
        "id": "gym-16",
        "title": "Dil Chori",
        "artist": "PARTY",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/PARTY/Dil%20Chori_spotdown.org.mp3",
        "artwork": "/image/artwork/gym-16.jpg"
      },
      {
        "id": "gym-17",
        "title": "Do Numbari - From “Mirzapur The Movie”",
        "artist": "PARTY",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/PARTY/Do%20Numbari%20-%20From%20%E2%80%9CMirzapur%20The%20Movie%E2%80%9D_spotdown.org.mp3",
        "artwork": "/image/artwork/gym-17.jpg"
      },
      {
        "id": "gym-18",
        "title": "Dus Bahane 2.0  (feat. K.K., Shaan, Tulsi Kumar)",
        "artist": "PARTY",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/PARTY/Dus%20Bahane%202.0%20(From%20_Baaghi%203_)%20(feat.%20K.K.%2C%20Shaan%2C%20Tulsi%20Kumar)_spotdown.org.mp3",
        "artwork": "/image/artwork/gym-18.jpg"
      },
      {
        "id": "gym-19",
        "title": "Gallan Goodiyaan",
        "artist": "PARTY",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/PARTY/Gallan%20Goodiyaan_spotdown.org.mp3",
        "artwork": "/image/artwork/gym-19.jpg"
      },
      {
        "id": "gym-20",
        "title": "Garmi  (feat. Varun Dhawan)",
        "artist": "PARTY",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/PARTY/Garmi%20(From%20_Street%20Dancer%203D_)%20(feat.%20Varun%20Dhawan)_spotdown.org.mp3",
        "artwork": "/image/artwork/gym-20.jpg"
      },
      {
        "id": "gym-21",
        "title": "Genda Phool (feat. Payal Dev)",
        "artist": "PARTY",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/PARTY/Genda%20Phool%20(feat.%20Payal%20Dev)_spotdown.org.mp3",
        "artwork": "/image/artwork/gym-21.jpg"
      },
      {
        "id": "gym-22",
        "title": "Ghungroo",
        "artist": "PARTY",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/PARTY/Ghungroo%20(From%20_War_)_spotdown.org.mp3",
        "artwork": "/image/artwork/gym-22.jpg"
      },
      {
        "id": "gym-23",
        "title": "Hauli Hauli",
        "artist": "PARTY",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/PARTY/Hauli%20Hauli%20(From%20_De%20De%20Pyaar%20De_)_spotdown.org.mp3",
        "artwork": "/image/artwork/gym-23.jpg"
      },
      {
        "id": "gym-24",
        "title": "Heer Aasmani",
        "artist": "PARTY",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/PARTY/Heer%20Aasmani%20(From%20_Fighter_)_spotdown.org.mp3",
        "artwork": "/image/artwork/gym-24.jpg"
      },
      {
        "id": "gym-25",
        "title": "Humraah",
        "artist": "PARTY",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/PARTY/Humraah%20(From%20_Malang%20-%20Unleash%20The%20Madness_)_spotdown.org.mp3",
        "artwork": "/image/artwork/gym-25.jpg"
      },
      {
        "id": "gym-26",
        "title": "Husnn Hai Suhaana New",
        "artist": "PARTY",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/PARTY/Husnn%20Hai%20Suhaana%20New%20(from%20_Coolie%20No.%201_)_spotdown.org.mp3",
        "artwork": "/image/artwork/gym-26.jpg"
      },
      {
        "id": "gym-27",
        "title": "Illegal Weapon 2.0",
        "artist": "PARTY",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/PARTY/Illegal%20Weapon%202.0%20(From%20_Street%20Dancer%203D_)_spotdown.org.mp3",
        "artwork": "/image/artwork/gym-27.jpg"
      },
      {
        "id": "gym-28",
        "title": "Jab Koi Baat - Recreated",
        "artist": "PARTY",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/PARTY/Jab%20Koi%20Baat%20-%20Recreated_spotdown.org.mp3",
        "artwork": "/image/artwork/gym-28.jpg"
      },
      {
        "id": "gym-29",
        "title": "Kar Gayi Chull",
        "artist": "PARTY",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/PARTY/Kar%20Gayi%20Chull_spotdown.org.mp3",
        "artwork": "/image/artwork/gym-29.jpg"
      },
      {
        "id": "gym-30",
        "title": "Khalibali",
        "artist": "PARTY",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/PARTY/Khalibali_spotdown.org.mp3",
        "artwork": "/image/artwork/gym-30.jpg"
      },
      {
        "id": "gym-31",
        "title": "Kukkad",
        "artist": "PARTY",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/PARTY/Kukkad_spotdown.org.mp3",
        "artwork": "/image/artwork/gym-31.jpg"
      },
      {
        "id": "gym-32",
        "title": "Lakshya",
        "artist": "PARTY",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/PARTY/Lakshya_spotdown.org.mp3",
        "artwork": "/image/artwork/gym-32.jpg"
      },
      {
        "id": "gym-33",
        "title": "Lat Lag Gayee",
        "artist": "PARTY",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/PARTY/Lat%20Lag%20Gayee_spotdown.org.mp3",
        "artwork": "/image/artwork/gym-33.jpg"
      },
      {
        "id": "gym-34",
        "title": "Malang (Title Track) [From  Malang - Unleash The Madness ]",
        "artist": "PARTY",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/PARTY/Malang%20(Title%20Track)%20%5BFrom%20_Malang%20-%20Unleash%20The%20Madness_%5D_spotdown.org.mp3",
        "artwork": "/image/artwork/gym-34.jpg"
      },
      {
        "id": "gym-35",
        "title": "Mauja Hi Mauja",
        "artist": "PARTY",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/PARTY/Mauja%20Hi%20Mauja_spotdown.org.mp3",
        "artwork": "/image/artwork/gym-35.jpg"
      },
      {
        "id": "gym-36",
        "title": "Naal Nachna",
        "artist": "PARTY",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/PARTY/Naal%20Nachna_spotdown.org.mp3",
        "artwork": "/image/artwork/gym-36.jpg"
      },
      {
        "id": "gym-37",
        "title": "O Gujariya",
        "artist": "PARTY",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/PARTY/O%20Gujariya_spotdown.org.mp3",
        "artwork": "/image/artwork/gym-37.jpg"
      },
      {
        "id": "gym-38",
        "title": "O Mere Balam",
        "artist": "PARTY",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/PARTY/O%20Mere%20Balam_spotdown.org.mp3",
        "artwork": "/image/artwork/gym-38.jpg"
      },
      {
        "id": "gym-39",
        "title": "O Saki Saki",
        "artist": "PARTY",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/PARTY/O%20Saki%20Saki%20(From%20_Batla%20House_)_spotdown.org.mp3",
        "artwork": "/image/artwork/gym-39.jpg"
      },
      {
        "id": "gym-40",
        "title": "Party All Night",
        "artist": "PARTY",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/PARTY/Party%20All%20Night_spotdown.org.mp3",
        "artwork": "/image/artwork/gym-40.jpg"
      },
      {
        "id": "gym-41",
        "title": "Proper Patola",
        "artist": "PARTY",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/PARTY/Proper%20Patola_spotdown.org.mp3",
        "artwork": "/image/artwork/gym-41.jpg"
      },
      {
        "id": "gym-42",
        "title": "Run Down The City - Monica",
        "artist": "PARTY",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/PARTY/Run%20Down%20The%20City%20-%20Monica_spotdown.org.mp3",
        "artwork": "/image/artwork/gym-42.jpg"
      },
      {
        "id": "gym-43",
        "title": "She Move It Like",
        "artist": "PARTY",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/PARTY/She%20Move%20It%20Like_spotdown.org.mp3",
        "artwork": "/image/artwork/gym-43.jpg"
      },
      {
        "id": "gym-44",
        "title": "Sooraj Dooba Hain",
        "artist": "PARTY",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/PARTY/Sooraj%20Dooba%20Hain_spotdown.org.mp3",
        "artwork": "/image/artwork/gym-44.jpg"
      },
      {
        "id": "gym-45",
        "title": "Sultan - Workout Remix",
        "artist": "PARTY",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/PARTY/Sultan%20-%20Workout%20Remix_spotdown.org.mp3",
        "artwork": "/image/artwork/gym-45.jpg"
      },
      {
        "id": "gym-46",
        "title": "Tabaahi",
        "artist": "PARTY",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/PARTY/Tabaahi%20-%20From%20_Toxic__spotdown.org.mp3",
        "artwork": "/image/artwork/gym-46.jpg"
      },
      {
        "id": "gym-47",
        "title": "The Humma Song",
        "artist": "PARTY",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/PARTY/The%20Humma%20Song_spotdown.org.mp3",
        "artwork": "/image/artwork/gym-47.jpg"
      },
      {
        "id": "gym-48",
        "title": "Vaari Jaavan",
        "artist": "PARTY",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/PARTY/Vaari%20Jaavan%20(From%20_Dhurandhar%20The%20Revenge_)_spotdown.org.mp3",
        "artwork": "/image/artwork/gym-48.jpg"
      },
      {
        "id": "gym-49",
        "title": "Yaar Naa Miley",
        "artist": "PARTY",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/PARTY/Yaar%20Naa%20Miley_spotdown.org.mp3",
        "artwork": "/image/artwork/gym-49.jpg"
      },
      {
        "id": "gym-50",
        "title": "Zinda",
        "artist": "PARTY",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/PARTY/Zinda_spotdown.org.mp3",
        "artwork": "/image/artwork/gym-50.jpg"
      }
    ]
  },
  {
    "id": "long-drive",
    "title": "LONG DRIVE",
    "name": "LONG DRIVE",
    "slug": "long-drive",
    "description": "Night rides & endless vibes",
    "tagline": "Night rides & endless vibes",
    "background": "/image/bg/Long_Drive_img.png",
    "image": "/image/bg/Long_Drive_img.png",
    "logo": "/image/logo/LongDrive_logo.png",
    "accentColor": "#2A4B6F",
    "accentColorRGB": "42, 75, 111",
    "song": {
      "title": "Aadat Se Majboor",
      "artist": "LONG DRIVE",
      "artwork": "/image/artwork/long-drive-1.jpg",
      "audio": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Long%20Drive/Aadat%20Se%20Majboor_spotdown.org.mp3",
      "duration": "4:00"
    },
    "tracks": [
      {
        "id": "long-drive-1",
        "title": "Aadat Se Majboor",
        "artist": "LONG DRIVE",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Long%20Drive/Aadat%20Se%20Majboor_spotdown.org.mp3",
        "artwork": "/image/artwork/long-drive-1.jpg"
      },
      {
        "id": "long-drive-2",
        "title": "Badri Ki Dulhania (Title Track) [From  Badrinath Ki Dulhania ]",
        "artist": "LONG DRIVE",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Long%20Drive/Badri%20Ki%20Dulhania%20(Title%20Track)%20%5BFrom%20_Badrinath%20Ki%20Dulhania_%5D_spotdown.org.mp3",
        "artwork": "/image/artwork/long-drive-2.jpg"
      },
      {
        "id": "long-drive-3",
        "title": "Balam Pichkari",
        "artist": "LONG DRIVE",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Long%20Drive/Balam%20Pichkari_spotdown.org.mp3",
        "artwork": "/image/artwork/long-drive-3.jpg"
      },
      {
        "id": "long-drive-4",
        "title": "Besharmi Ki Height",
        "artist": "LONG DRIVE",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Long%20Drive/Besharmi%20Ki%20Height_spotdown.org.mp3",
        "artwork": "/image/artwork/long-drive-4.jpg"
      },
      {
        "id": "long-drive-5",
        "title": "Bom Diggy Diggy",
        "artist": "LONG DRIVE",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Long%20Drive/Bom%20Diggy%20Diggy_spotdown.org.mp3",
        "artwork": "/image/artwork/long-drive-5.jpg"
      },
      {
        "id": "long-drive-6",
        "title": "Buddhu Sa Mann",
        "artist": "LONG DRIVE",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Long%20Drive/Buddhu%20Sa%20Mann_spotdown.org.mp3",
        "artwork": "/image/artwork/long-drive-6.jpg"
      },
      {
        "id": "long-drive-7",
        "title": "Chikni Chameli",
        "artist": "LONG DRIVE",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Long%20Drive/Chikni%20Chameli_spotdown.org.mp3",
        "artwork": "/image/artwork/long-drive-7.jpg"
      },
      {
        "id": "long-drive-8",
        "title": "Chittiyaan Kalaiyaan",
        "artist": "LONG DRIVE",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Long%20Drive/Chittiyaan%20Kalaiyaan_spotdown.org.mp3",
        "artwork": "/image/artwork/long-drive-8.jpg"
      },
      {
        "id": "long-drive-9",
        "title": "Daaru Desi",
        "artist": "LONG DRIVE",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Long%20Drive/Daaru%20Desi_spotdown.org.mp3",
        "artwork": "/image/artwork/long-drive-9.jpg"
      },
      {
        "id": "long-drive-10",
        "title": "Drama Queen",
        "artist": "LONG DRIVE",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Long%20Drive/Drama%20Queen_spotdown.org.mp3",
        "artwork": "/image/artwork/long-drive-10.jpg"
      },
      {
        "id": "long-drive-11",
        "title": "Girl I Need You",
        "artist": "LONG DRIVE",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Long%20Drive/Girl%20I%20Need%20You%20(From%20_Baaghi_)_spotdown.org.mp3",
        "artwork": "/image/artwork/long-drive-11.jpg"
      },
      {
        "id": "long-drive-12",
        "title": "Gulabi",
        "artist": "LONG DRIVE",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Long%20Drive/Gulabi_spotdown.org.mp3",
        "artwork": "/image/artwork/long-drive-12.jpg"
      },
      {
        "id": "long-drive-13",
        "title": "Hawa Hawa",
        "artist": "LONG DRIVE",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Long%20Drive/Hawa%20Hawa_spotdown.org.mp3",
        "artwork": "/image/artwork/long-drive-13.jpg"
      },
      {
        "id": "long-drive-14",
        "title": "Hookah Bar",
        "artist": "LONG DRIVE",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Long%20Drive/Hookah%20Bar_spotdown.org.mp3",
        "artwork": "/image/artwork/long-drive-14.jpg"
      },
      {
        "id": "long-drive-15",
        "title": "Ik Vaari Aa",
        "artist": "LONG DRIVE",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Long%20Drive/Ik%20Vaari%20Aa_spotdown.org.mp3",
        "artwork": "/image/artwork/long-drive-15.jpg"
      },
      {
        "id": "long-drive-16",
        "title": "Jhalla Wallah",
        "artist": "LONG DRIVE",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Long%20Drive/Jhalla%20Wallah_spotdown.org.mp3",
        "artwork": "/image/artwork/long-drive-16.jpg"
      },
      {
        "id": "long-drive-17",
        "title": "Kabhi Kabhi Aditi",
        "artist": "LONG DRIVE",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Long%20Drive/Kabhi%20Kabhi%20Aditi_spotdown.org.mp3",
        "artwork": "/image/artwork/long-drive-17.jpg"
      },
      {
        "id": "long-drive-18",
        "title": "Kamariya",
        "artist": "LONG DRIVE",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Long%20Drive/Kamariya_spotdown.org.mp3",
        "artwork": "/image/artwork/long-drive-18.jpg"
      },
      {
        "id": "long-drive-19",
        "title": "Kudi Nu Nachne De",
        "artist": "LONG DRIVE",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Long%20Drive/Kudi%20Nu%20Nachne%20De%20(From%20_Angrezi%20Medium_)_spotdown.org.mp3",
        "artwork": "/image/artwork/long-drive-19.jpg"
      },
      {
        "id": "long-drive-20",
        "title": "Love You Zindagi - Club Mix",
        "artist": "LONG DRIVE",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Long%20Drive/Love%20You%20Zindagi%20-%20Club%20Mix_spotdown.org.mp3",
        "artwork": "/image/artwork/long-drive-20.jpg"
      },
      {
        "id": "long-drive-21",
        "title": "Luv Letter",
        "artist": "LONG DRIVE",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Long%20Drive/Luv%20Letter_spotdown.org.mp3",
        "artwork": "/image/artwork/long-drive-21.jpg"
      },
      {
        "id": "long-drive-22",
        "title": "Masakali",
        "artist": "LONG DRIVE",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Long%20Drive/Masakali_spotdown.org.mp3",
        "artwork": "/image/artwork/long-drive-22.jpg"
      },
      {
        "id": "long-drive-23",
        "title": "Mast Magan",
        "artist": "LONG DRIVE",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Long%20Drive/Mast%20Magan%20(From%20_2%20States_)_spotdown.org.mp3",
        "artwork": "/image/artwork/long-drive-23.jpg"
      },
      {
        "id": "long-drive-24",
        "title": "Matargashti",
        "artist": "LONG DRIVE",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Long%20Drive/Matargashti_spotdown.org.mp3",
        "artwork": "/image/artwork/long-drive-24.jpg"
      },
      {
        "id": "long-drive-25",
        "title": "Milegi Milegi",
        "artist": "LONG DRIVE",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Long%20Drive/Milegi%20Milegi%20(From%20_Stree_)_spotdown.org.mp3",
        "artwork": "/image/artwork/long-drive-25.jpg"
      },
      {
        "id": "long-drive-26",
        "title": "Nashe Si Chadh Gayi",
        "artist": "LONG DRIVE",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Long%20Drive/Nashe%20Si%20Chadh%20Gayi_spotdown.org.mp3",
        "artwork": "/image/artwork/long-drive-26.jpg"
      },
      {
        "id": "long-drive-27",
        "title": "Ok Jaanu Title Track",
        "artist": "LONG DRIVE",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Long%20Drive/Ok%20Jaanu%20Title%20Track_spotdown.org.mp3",
        "artwork": "/image/artwork/long-drive-27.jpg"
      },
      {
        "id": "long-drive-28",
        "title": "Palat - Tera Hero Idhar Hai",
        "artist": "LONG DRIVE",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Long%20Drive/Palat%20-%20Tera%20Hero%20Idhar%20Hai%20(From%20_Main%20Tera%20Hero_)_spotdown.org.mp3",
        "artwork": "/image/artwork/long-drive-28.jpg"
      },
      {
        "id": "long-drive-29",
        "title": "Raabta (Title Track) [From  Raabta ]",
        "artist": "LONG DRIVE",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Long%20Drive/Raabta%20(Title%20Track)%20%5BFrom%20_Raabta_%5D_spotdown.org.mp3",
        "artwork": "/image/artwork/long-drive-29.jpg"
      },
      {
        "id": "long-drive-30",
        "title": "Radha (1)",
        "artist": "LONG DRIVE",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Long%20Drive/Radha_spotdown.org%20(1).mp3",
        "artwork": "/image/artwork/long-drive-30.jpg"
      },
      {
        "id": "long-drive-31",
        "title": "Radha",
        "artist": "LONG DRIVE",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Long%20Drive/Radha_spotdown.org.mp3",
        "artwork": "/image/artwork/long-drive-31.jpg"
      },
      {
        "id": "long-drive-32",
        "title": "Sheila Ki Jawani",
        "artist": "LONG DRIVE",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Long%20Drive/Sheila%20Ki%20Jawani_spotdown.org.mp3",
        "artwork": "/image/artwork/long-drive-32.jpg"
      },
      {
        "id": "long-drive-33",
        "title": "Subha Hone Na De",
        "artist": "LONG DRIVE",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Long%20Drive/Subha%20Hone%20Na%20De_spotdown.org.mp3",
        "artwork": "/image/artwork/long-drive-33.jpg"
      },
      {
        "id": "long-drive-34",
        "title": "The Breakup Song",
        "artist": "LONG DRIVE",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Long%20Drive/The%20Breakup%20Song_spotdown.org.mp3",
        "artwork": "/image/artwork/long-drive-34.jpg"
      },
      {
        "id": "long-drive-35",
        "title": "Tu Mera Hero",
        "artist": "LONG DRIVE",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Long%20Drive/Tu%20Mera%20Hero_spotdown.org.mp3",
        "artwork": "/image/artwork/long-drive-35.jpg"
      },
      {
        "id": "long-drive-36",
        "title": "Tum Hi Ho Bandhu",
        "artist": "LONG DRIVE",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Long%20Drive/Tum%20Hi%20Ho%20Bandhu_spotdown.org.mp3",
        "artwork": "/image/artwork/long-drive-36.jpg"
      },
      {
        "id": "long-drive-37",
        "title": "Uff Teri Adaa",
        "artist": "LONG DRIVE",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Long%20Drive/Uff%20Teri%20Adaa_spotdown.org.mp3",
        "artwork": "/image/artwork/long-drive-37.jpg"
      },
      {
        "id": "long-drive-38",
        "title": "Vele",
        "artist": "LONG DRIVE",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Long%20Drive/Vele_spotdown.org.mp3",
        "artwork": "/image/artwork/long-drive-38.jpg"
      }
    ]
  },
  {
    "id": "90s",
    "title": "RAJU MISTRI",
    "name": "RAJU MISTRI",
    "slug": "90s",
    "description": "Back to the good old days",
    "tagline": "Back to the good old days",
    "background": "/image/bg/Raju_Mistri.png",
    "image": "/image/bg/Raju_Mistri.png",
    "logo": "/image/logo/Raju_mistri.png",
    "accentColor": "#B8863B",
    "accentColorRGB": "184, 134, 59",
    "song": {
      "title": "Abhi to Mohabbat Ka",
      "artist": "RAJU MISTRI",
      "artwork": "/image/artwork/90s-1.jpg",
      "audio": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Abhi%20to%20Mohabbat%20Ka%20(From%20_Hum%20Ho%20Gaye%20Aap%20Ke_)_spotdown.org.mp3",
      "duration": "4:00"
    },
    "tracks": [
      {
        "id": "90s-1",
        "title": "Abhi to Mohabbat Ka",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Abhi%20to%20Mohabbat%20Ka%20(From%20_Hum%20Ho%20Gaye%20Aap%20Ke_)_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-1.jpg"
      },
      {
        "id": "90s-2",
        "title": "Ae Mere Humsafar",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Ae%20Mere%20Humsafar_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-2.jpg"
      },
      {
        "id": "90s-3",
        "title": "Aisi Deewangi",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Aisi%20Deewangi_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-3.jpg"
      },
      {
        "id": "90s-4",
        "title": "Are Re Are",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Are%20Re%20Are_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-4.jpg"
      },
      {
        "id": "90s-5",
        "title": "Baazigar O Baazigar",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Baazigar%20O%20Baazigar%20(From%20_Baazigar_)_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-5.jpg"
      },
      {
        "id": "90s-6",
        "title": "Barsaat Ke Mausam Mein",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Barsaat%20Ke%20Mausam%20Mein_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-6.jpg"
      },
      {
        "id": "90s-7",
        "title": "Chaaha Hai Tujhko",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Chaaha%20Hai%20Tujhko_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-7.jpg"
      },
      {
        "id": "90s-8",
        "title": "Chaaha Toh Bahut",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Chaaha%20Toh%20Bahut_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-8.jpg"
      },
      {
        "id": "90s-9",
        "title": "Chhupana Bhi Nahin Aata",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Chhupana%20Bhi%20Nahin%20Aata_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-9.jpg"
      },
      {
        "id": "90s-10",
        "title": "Chori Chori Dil Tera",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Chori%20Chori%20Dil%20Tera_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-10.jpg"
      },
      {
        "id": "90s-11",
        "title": "Chura Ke Dil Mera",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Chura%20Ke%20Dil%20Mera_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-11.jpg"
      },
      {
        "id": "90s-12",
        "title": "Dekha Hai Pehli Baar",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Dekha%20Hai%20Pehli%20Baar%20(From%20_Saajan_)_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-12.jpg"
      },
      {
        "id": "90s-13",
        "title": "Dekhne Walon Ne",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Dekhne%20Walon%20Ne%20-%20From%20_Chori%20Chori%20Chupke%20Chupke__spotdown.org.mp3",
        "artwork": "/image/artwork/90s-13.jpg"
      },
      {
        "id": "90s-14",
        "title": "Dil Cheer Ke Dekh",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Dil%20Cheer%20Ke%20Dekh_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-14.jpg"
      },
      {
        "id": "90s-15",
        "title": "Dil Ka Aalam",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Dil%20Ka%20Aalam%20(From%20_Aashiqui_)_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-15.jpg"
      },
      {
        "id": "90s-16",
        "title": "Ghar Se Nikalte",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Ghar%20Se%20Nikalte_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-16.jpg"
      },
      {
        "id": "90s-17",
        "title": "Hum Nahin",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Hum%20Nahin_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-17.jpg"
      },
      {
        "id": "90s-18",
        "title": "Hum Yaar Hai Tumhare",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Hum%20Yaar%20Hai%20Tumhare_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-18.jpg"
      },
      {
        "id": "90s-19",
        "title": "Humko Sirf Tumse",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Humko%20Sirf%20Tumse_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-19.jpg"
      },
      {
        "id": "90s-20",
        "title": "Is Pyar Se Meri Taraf Na Dekho - Duet Version",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Is%20Pyar%20Se%20Meri%20Taraf%20Na%20Dekho%20-%20Duet%20Version_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-20.jpg"
      },
      {
        "id": "90s-21",
        "title": "Is Tarah Aashiqui Ka - Kumar Sanu Version",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Is%20Tarah%20Aashiqui%20Ka%20-%20Kumar%20Sanu%20Version_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-21.jpg"
      },
      {
        "id": "90s-22",
        "title": "Jaadu Teri Nazar",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Jaadu%20Teri%20Nazar_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-22.jpg"
      },
      {
        "id": "90s-23",
        "title": "Jaan - E - Jigar Jaaneman",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Jaan%20-%20E%20-%20Jigar%20Jaaneman%20(From%20_Aashiqui_)_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-23.jpg"
      },
      {
        "id": "90s-24",
        "title": "Jeeta Tha Jiske Liye",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Jeeta%20Tha%20Jiske%20Liye%20(From%20_Dilwale_)_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-24.jpg"
      },
      {
        "id": "90s-25",
        "title": "Jo Bhi Kasmein",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Jo%20Bhi%20Kasmein_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-25.jpg"
      },
      {
        "id": "90s-26",
        "title": "Kitaben Bahut Si",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Kitaben%20Bahut%20Si%20(From%20_Baazigar_)_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-26.jpg"
      },
      {
        "id": "90s-27",
        "title": "Kitna Haseen Chehra",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Kitna%20Haseen%20Chehra%20(From%20_Dilwale_)_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-27.jpg"
      },
      {
        "id": "90s-28",
        "title": "Koi Na Koi Chahiye",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Koi%20Na%20Koi%20Chahiye%20(From%20_Deewana_)_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-28.jpg"
      },
      {
        "id": "90s-29",
        "title": "Lagi Aaj Sawan Ki",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Lagi%20Aaj%20Sawan%20Ki_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-29.jpg"
      },
      {
        "id": "90s-30",
        "title": "Main Duniya Bhula Doonga",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Main%20Duniya%20Bhula%20Doonga%20(From%20_Aashiqui_)_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-30.jpg"
      },
      {
        "id": "90s-31",
        "title": "Maine Pyar Tumhi Se Kiya Hai",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Maine%20Pyar%20Tumhi%20Se%20Kiya%20Hai_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-31.jpg"
      },
      {
        "id": "90s-32",
        "title": "Mohabbat Ki Nahin Jaati",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Mohabbat%20Ki%20Nahin%20Jaati_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-32.jpg"
      },
      {
        "id": "90s-33",
        "title": "Mubarak Mubarak",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Mubarak%20Mubarak_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-33.jpg"
      },
      {
        "id": "90s-34",
        "title": "Mujhe Neend Na Aaye",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Mujhe%20Neend%20Na%20Aaye_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-34.jpg"
      },
      {
        "id": "90s-35",
        "title": "Mujhse Mohabbat Ka",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Mujhse%20Mohabbat%20Ka_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-35.jpg"
      },
      {
        "id": "90s-36",
        "title": "Na Kajare Ki Dhar",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Na%20Kajare%20Ki%20Dhar%20(From%20_Mohra_)_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-36.jpg"
      },
      {
        "id": "90s-37",
        "title": "Neend Churayee Meri",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Neend%20Churayee%20Meri_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-37.jpg"
      },
      {
        "id": "90s-38",
        "title": "Paas Woh Aane Lage",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Paas%20Woh%20Aane%20Lage%20(From%20_Main%20Khiladi%20Tu%20Anari_)_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-38.jpg"
      },
      {
        "id": "90s-39",
        "title": "Pardesi Pardesi",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Pardesi%20Pardesi_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-39.jpg"
      },
      {
        "id": "90s-40",
        "title": "Pehli Pehli Baar Mohabbat Ki Hai",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Pehli%20Pehli%20Baar%20Mohabbat%20Ki%20Hai%20(From%20_Sirf%20Tum_)_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-40.jpg"
      },
      {
        "id": "90s-41",
        "title": "Pucho Zara Pucho",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Pucho%20Zara%20Pucho_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-41.jpg"
      },
      {
        "id": "90s-42",
        "title": "Pyar Kar",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Pyar%20Kar_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-42.jpg"
      },
      {
        "id": "90s-43",
        "title": "Raah Mein Unse Mulaqat",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Raah%20Mein%20Unse%20Mulaqat_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-43.jpg"
      },
      {
        "id": "90s-44",
        "title": "Sab Kuchh Bhula Diya (Female)",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Sab%20Kuchh%20Bhula%20Diya%20(Female)_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-44.jpg"
      },
      {
        "id": "90s-45",
        "title": "Sajan Sajan Teri Dulhan",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Sajan%20Sajan%20Teri%20Dulhan_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-45.jpg"
      },
      {
        "id": "90s-46",
        "title": "So Gaya Yeh Jahan",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/So%20Gaya%20Yeh%20Jahan_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-46.jpg"
      },
      {
        "id": "90s-47",
        "title": "Sochenge Tumhe Pyar",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Sochenge%20Tumhe%20Pyar%20(From%20_Deewana_)_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-47.jpg"
      },
      {
        "id": "90s-48",
        "title": "Tere Dar Par Sanam - Male Version",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Tere%20Dar%20Par%20Sanam%20-%20Male%20Version_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-48.jpg"
      },
      {
        "id": "90s-49",
        "title": "Teri Umeed Tera Intezar",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Teri%20Umeed%20Tera%20Intezar_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-49.jpg"
      },
      {
        "id": "90s-50",
        "title": "To Chalun",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/To%20Chalun%20-%20From%20_Border__spotdown.org.mp3",
        "artwork": "/image/artwork/90s-50.jpg"
      },
      {
        "id": "90s-51",
        "title": "Too Shayar Hai Main Teri Shayari",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Too%20Shayar%20Hai%20Main%20Teri%20Shayari%20(From%20_Saajan_)_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-51.jpg"
      },
      {
        "id": "90s-52",
        "title": "Tu Pyar Hai Kisi Aur Ka",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Tu%20Pyar%20Hai%20Kisi%20Aur%20Ka_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-52.jpg"
      },
      {
        "id": "90s-53",
        "title": "Tum Dil Ki Dhadkan Mein",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Tum%20Dil%20Ki%20Dhadkan%20Mein%20(From%20_Dhadkan_)_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-53.jpg"
      },
      {
        "id": "90s-54",
        "title": "Tumhein Apna Banane Ki Kasam Khai Hai",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Tumhein%20Apna%20Banane%20Ki%20Kasam%20Khai%20Hai_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-54.jpg"
      },
      {
        "id": "90s-55",
        "title": "Tumsa Koi Pyaara",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Tumsa%20Koi%20Pyaara_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-55.jpg"
      },
      {
        "id": "90s-56",
        "title": "Tumse Milna",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Tumse%20Milna_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-56.jpg"
      },
      {
        "id": "90s-57",
        "title": "Tumse Milne Ki Tamanna Hai",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Tumse%20Milne%20Ki%20Tamanna%20Hai_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-57.jpg"
      },
      {
        "id": "90s-58",
        "title": "Waada Raha Sanam",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Waada%20Raha%20Sanam%20(From%20_Khiladi_)_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-58.jpg"
      },
      {
        "id": "90s-59",
        "title": "Woh Ladki Bahut Yaad Aati",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Woh%20Ladki%20Bahut%20Yaad%20Aati_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-59.jpg"
      },
      {
        "id": "90s-60",
        "title": "Ye Kaali Kaali Aankhen",
        "artist": "RAJU MISTRI",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Raju%20Mistri/Ye%20Kaali%20Kaali%20Aankhen%20(From%20_Baazigar_)_spotdown.org.mp3",
        "artwork": "/image/artwork/90s-60.jpg"
      }
    ]
  },
  {
    "id": "haryanwi",
    "title": "BABLU PAINTER",
    "name": "BABLU PAINTER",
    "slug": "haryanwi",
    "description": "Desi roots & open fields",
    "tagline": "Desi roots & open fields",
    "background": "/image/bg/Bablu_painter.png",
    "image": "/image/bg/Bablu_painter.png",
    "logo": "/image/logo/Bablu_painter.png",
    "accentColor": "#8B7D3C",
    "accentColorRGB": "139, 125, 60",
    "song": {
      "title": "Aaj Ki Raat",
      "artist": "BABLU PAINTER",
      "artwork": "/image/artwork/haryanwi-1.jpg",
      "audio": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Aaj%20Ki%20Raat_spotdown.org.mp3",
      "duration": "4:00"
    },
    "tracks": [
      {
        "id": "haryanwi-1",
        "title": "Aaj Ki Raat",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Aaj%20Ki%20Raat_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-1.jpg"
      },
      {
        "id": "haryanwi-2",
        "title": "Aankhein Khuli",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Aankhein%20Khuli_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-2.jpg"
      },
      {
        "id": "haryanwi-3",
        "title": "Aao Milo Chalo",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Aao%20Milo%20Chalo_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-3.jpg"
      },
      {
        "id": "haryanwi-4",
        "title": "Ainvayi Ainvayi",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Ainvayi%20Ainvayi_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-4.jpg"
      },
      {
        "id": "haryanwi-5",
        "title": "Ajnabi Shehar",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Ajnabi%20Shehar_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-5.jpg"
      },
      {
        "id": "haryanwi-6",
        "title": "Andekhi Anjaani",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Andekhi%20Anjaani_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-6.jpg"
      },
      {
        "id": "haryanwi-7",
        "title": "Are Re Are",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Are%20Re%20Are_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-7.jpg"
      },
      {
        "id": "haryanwi-8",
        "title": "Banke Tera Jogi",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Banke%20Tera%20Jogi_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-8.jpg"
      },
      {
        "id": "haryanwi-9",
        "title": "Barso Re",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Barso%20Re_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-9.jpg"
      },
      {
        "id": "haryanwi-10",
        "title": "Bholi Si Surat",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Bholi%20Si%20Surat_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-10.jpg"
      },
      {
        "id": "haryanwi-11",
        "title": "Bol Na Halke Halke",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Bol%20Na%20Halke%20Halke_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-11.jpg"
      },
      {
        "id": "haryanwi-12",
        "title": "Butterfly",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Butterfly%20(From%20_Jab%20Harry%20Met%20Sejal_)_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-12.jpg"
      },
      {
        "id": "haryanwi-13",
        "title": "Chale Jaise Hawaien",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Chale%20Jaise%20Hawaien_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-13.jpg"
      },
      {
        "id": "haryanwi-14",
        "title": "Channa Mereya",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Channa%20Mereya_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-14.jpg"
      },
      {
        "id": "haryanwi-15",
        "title": "Chote Chote Bhaiyon Ke Bade Bhaiya",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Chote%20Chote%20Bhaiyon%20Ke%20Bade%20Bhaiya_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-15.jpg"
      },
      {
        "id": "haryanwi-16",
        "title": "Chup Chup Ke",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Chup%20Chup%20Ke_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-16.jpg"
      },
      {
        "id": "haryanwi-17",
        "title": "Chura Ke Dil Mera",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Chura%20Ke%20Dil%20Mera_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-17.jpg"
      },
      {
        "id": "haryanwi-18",
        "title": "Dance Pe Chance",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Dance%20Pe%20Chance_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-18.jpg"
      },
      {
        "id": "haryanwi-19",
        "title": "Dastaan - E - Om Shanti Om",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Dastaan%20-%20E%20-%20Om%20Shanti%20Om_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-19.jpg"
      },
      {
        "id": "haryanwi-20",
        "title": "Dhadak Dhadak",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Dhadak%20Dhadak_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-20.jpg"
      },
      {
        "id": "haryanwi-21",
        "title": "Dil Dooba",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Dil%20Dooba%20(From%20_Khakee_)_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-21.jpg"
      },
      {
        "id": "haryanwi-22",
        "title": "Discowale Khisko",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Discowale%20Khisko_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-22.jpg"
      },
      {
        "id": "haryanwi-23",
        "title": "Do Anjaane Ajnabi",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Do%20Anjaane%20Ajnabi_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-23.jpg"
      },
      {
        "id": "haryanwi-24",
        "title": "Dum Dum",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Dum%20Dum_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-24.jpg"
      },
      {
        "id": "haryanwi-25",
        "title": "Ek Ladki",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Ek%20Ladki_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-25.jpg"
      },
      {
        "id": "haryanwi-26",
        "title": "Ghagra",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Ghagra_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-26.jpg"
      },
      {
        "id": "haryanwi-27",
        "title": "Gori Gori Gori Gori",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Gori%20Gori%20Gori%20Gori_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-27.jpg"
      },
      {
        "id": "haryanwi-28",
        "title": "Guzarish",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Guzarish%20(From%20_Ghajini_)_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-28.jpg"
      },
      {
        "id": "haryanwi-29",
        "title": "Hamari Shaadi Mein",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Hamari%20Shaadi%20Mein_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-29.jpg"
      },
      {
        "id": "haryanwi-30",
        "title": "Haule Haule",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Haule%20Haule_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-30.jpg"
      },
      {
        "id": "haryanwi-31",
        "title": "Hawayein",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Hawayein%20(From%20_Jab%20Harry%20Met%20Sejal_)_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-31.jpg"
      },
      {
        "id": "haryanwi-32",
        "title": "Heer",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Heer_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-32.jpg"
      },
      {
        "id": "haryanwi-33",
        "title": "Hum Dono Jaisa",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Hum%20Dono%20Jaisa_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-33.jpg"
      },
      {
        "id": "haryanwi-34",
        "title": "Humne Suna Hai",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Humne%20Suna%20Hai_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-34.jpg"
      },
      {
        "id": "haryanwi-35",
        "title": "Ishq Hua",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Ishq%20Hua_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-35.jpg"
      },
      {
        "id": "haryanwi-36",
        "title": "Ishq Shava",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Ishq%20Shava_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-36.jpg"
      },
      {
        "id": "haryanwi-37",
        "title": "It s the Time to Disco",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/It_s%20the%20Time%20to%20Disco_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-37.jpg"
      },
      {
        "id": "haryanwi-38",
        "title": "Jaadu Teri Nazar",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Jaadu%20Teri%20Nazar_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-38.jpg"
      },
      {
        "id": "haryanwi-39",
        "title": "Jag Soona Soona Lage",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Jag%20Soona%20Soona%20Lage_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-39.jpg"
      },
      {
        "id": "haryanwi-40",
        "title": "Janam Janam",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Janam%20Janam_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-40.jpg"
      },
      {
        "id": "haryanwi-41",
        "title": "Jhoom Barabar Jhoom",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Jhoom%20Barabar%20Jhoom_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-41.jpg"
      },
      {
        "id": "haryanwi-42",
        "title": "Jhoom",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Jhoom_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-42.jpg"
      },
      {
        "id": "haryanwi-43",
        "title": "Jiya Re",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Jiya%20Re_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-43.jpg"
      },
      {
        "id": "haryanwi-44",
        "title": "Kabira (Encore)",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Kabira%20(Encore)_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-44.jpg"
      },
      {
        "id": "haryanwi-45",
        "title": "Kabira",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Kabira_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-45.jpg"
      },
      {
        "id": "haryanwi-46",
        "title": "Kajra Re",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Kajra%20Re_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-46.jpg"
      },
      {
        "id": "haryanwi-47",
        "title": "Kal Ho Naa Ho - Sad",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Kal%20Ho%20Naa%20Ho%20-%20Sad_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-47.jpg"
      },
      {
        "id": "haryanwi-48",
        "title": "Koi Ladki Hai",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Koi%20Ladki%20Hai_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-48.jpg"
      },
      {
        "id": "haryanwi-49",
        "title": "Koi Mil Gaya",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Koi%20Mil%20Gaya_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-49.jpg"
      },
      {
        "id": "haryanwi-50",
        "title": "Kuch To Hua Hai",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Kuch%20To%20Hua%20Hai_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-50.jpg"
      },
      {
        "id": "haryanwi-51",
        "title": "Ladki Badi Anjani Hai",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Ladki%20Badi%20Anjani%20Hai_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-51.jpg"
      },
      {
        "id": "haryanwi-52",
        "title": "Laung Da Lashkara",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Laung%20Da%20Lashkara_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-52.jpg"
      },
      {
        "id": "haryanwi-53",
        "title": "Le Gayi",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Le%20Gayi_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-53.jpg"
      },
      {
        "id": "haryanwi-54",
        "title": "Maahi Ve",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Maahi%20Ve_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-54.jpg"
      },
      {
        "id": "haryanwi-55",
        "title": "Main Agar Kahoon",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Main%20Agar%20Kahoon%20(From%20_Om%20Shanti%20Om_)_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-55.jpg"
      },
      {
        "id": "haryanwi-56",
        "title": "Main Hoon Na(Sad)",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Main%20Hoon%20Na(Sad)_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-56.jpg"
      },
      {
        "id": "haryanwi-57",
        "title": "Main Hoon Na",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Main%20Hoon%20Na_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-57.jpg"
      },
      {
        "id": "haryanwi-58",
        "title": "Main Yahaan Hoon",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Main%20Yahaan%20Hoon_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-58.jpg"
      },
      {
        "id": "haryanwi-59",
        "title": "Mast Kalandar",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Mast%20Kalandar_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-59.jpg"
      },
      {
        "id": "haryanwi-60",
        "title": "Mere Khwabon Mein",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Mere%20Khwabon%20Mein_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-60.jpg"
      },
      {
        "id": "haryanwi-61",
        "title": "Mhare Hiwra Main Nache Mor",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Mhare%20Hiwra%20Main%20Nache%20Mor_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-61.jpg"
      },
      {
        "id": "haryanwi-62",
        "title": "Milan Abhi Aadha Adhura",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Milan%20Abhi%20Aadha%20Adhura_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-62.jpg"
      },
      {
        "id": "haryanwi-63",
        "title": "Mitwa",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Mitwa_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-63.jpg"
      },
      {
        "id": "haryanwi-64",
        "title": "Mujhe Haq Hai",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Mujhe%20Haq%20Hai_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-64.jpg"
      },
      {
        "id": "haryanwi-65",
        "title": "Nach Baliye",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Nach%20Baliye_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-65.jpg"
      },
      {
        "id": "haryanwi-66",
        "title": "Nagada Nagada",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Nagada%20Nagada_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-66.jpg"
      },
      {
        "id": "haryanwi-67",
        "title": "Nimbooda",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Nimbooda_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-67.jpg"
      },
      {
        "id": "haryanwi-68",
        "title": "O Jiji",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/O%20Jiji_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-68.jpg"
      },
      {
        "id": "haryanwi-69",
        "title": "O Re Piya",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/O%20Re%20Piya_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-69.jpg"
      },
      {
        "id": "haryanwi-70",
        "title": "Pairon Mein Bandhan Hai",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Pairon%20Mein%20Bandhan%20Hai_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-70.jpg"
      },
      {
        "id": "haryanwi-71",
        "title": "Piya Piya O Piya",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Piya%20Piya%20O%20Piya_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-71.jpg"
      },
      {
        "id": "haryanwi-72",
        "title": "Pretty Woman",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Pretty%20Woman_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-72.jpg"
      },
      {
        "id": "haryanwi-73",
        "title": "Rock N Roll Soniye",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Rock%20N%20Roll%20Soniye_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-73.jpg"
      },
      {
        "id": "haryanwi-74",
        "title": "Ruk Ja O Dil Deewane",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Ruk%20Ja%20O%20Dil%20Deewane_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-74.jpg"
      },
      {
        "id": "haryanwi-75",
        "title": "Sajdaa",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Sajdaa_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-75.jpg"
      },
      {
        "id": "haryanwi-76",
        "title": "Sau Dard",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Sau%20Dard_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-76.jpg"
      },
      {
        "id": "haryanwi-77",
        "title": "Say  Shava Shava",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Say%20_Shava%20Shava__spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-77.jpg"
      },
      {
        "id": "haryanwi-78",
        "title": "Sharara",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Sharara_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-78.jpg"
      },
      {
        "id": "haryanwi-79",
        "title": "Soni Soni",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Soni%20Soni_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-79.jpg"
      },
      {
        "id": "haryanwi-80",
        "title": "Tainu Leke",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Tainu%20Leke%20(From%20_Salaam-E-Ishq_)_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-80.jpg"
      },
      {
        "id": "haryanwi-81",
        "title": "Tere Bina",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Tere%20Bina_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-81.jpg"
      },
      {
        "id": "haryanwi-82",
        "title": "Tere Liye",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Tere%20Liye_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-82.jpg"
      },
      {
        "id": "haryanwi-83",
        "title": "Tujh Mein Rab Dikhta Hai",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Tujh%20Mein%20Rab%20Dikhta%20Hai_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-83.jpg"
      },
      {
        "id": "haryanwi-84",
        "title": "Tujhe Yaad Na Meri Aayee",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Tujhe%20Yaad%20Na%20Meri%20Aayee_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-84.jpg"
      },
      {
        "id": "haryanwi-85",
        "title": "Tum Se Hi",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Tum%20Se%20Hi_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-85.jpg"
      },
      {
        "id": "haryanwi-86",
        "title": "Tumse Milke Dil Ka",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Tumse%20Milke%20Dil%20Ka%20(From%20_Main%20Hoon%20Na_)_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-86.jpg"
      },
      {
        "id": "haryanwi-87",
        "title": "Where s the Party Tonight",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Where_s%20the%20Party%20Tonight_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-87.jpg"
      },
      {
        "id": "haryanwi-88",
        "title": "Yeh Ladka Hai Allah",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Yeh%20Ladka%20Hai%20Allah_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-88.jpg"
      },
      {
        "id": "haryanwi-89",
        "title": "Yeh Ladka Hai Deewana",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Yeh%20Ladka%20Hai%20Deewana_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-89.jpg"
      },
      {
        "id": "haryanwi-90",
        "title": "Zinda Rehti Hain Mohabbatein",
        "artist": "BABLU PAINTER",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Bablu%20Painter/Zinda%20Rehti%20Hain%20Mohabbatein_spotdown.org.mp3",
        "artwork": "/image/artwork/haryanwi-90.jpg"
      }
    ]
  },
  {
    "id": "punjabi",
    "title": "SALIM MECHANIC",
    "name": "SALIM MECHANIC",
    "slug": "punjabi",
    "description": "Beats, bhangra & celebrations",
    "tagline": "Beats, bhangra & celebrations",
    "background": "/image/bg/Salim_Mechanic.png",
    "image": "/image/bg/Salim_Mechanic.png",
    "logo": "/image/logo/SALIM_MECHANIC.png",
    "accentColor": "#C45B28",
    "accentColorRGB": "196, 91, 40",
    "song": {
      "title": "Aankh Hai Bhari Bhari (Duet Version)",
      "artist": "SALIM MECHANIC",
      "artwork": "/image/artwork/punjabi-1.jpg",
      "audio": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Aankh%20Hai%20Bhari%20Bhari%20(Duet%20Version)%20-%20From%20_Tum%20Se%20Achcha%20Kaun%20Hai__spotdown.org.mp3",
      "duration": "4:00"
    },
    "tracks": [
      {
        "id": "punjabi-1",
        "title": "Aankh Hai Bhari Bhari (Duet Version)",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Aankh%20Hai%20Bhari%20Bhari%20(Duet%20Version)%20-%20From%20_Tum%20Se%20Achcha%20Kaun%20Hai__spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-1.jpg"
      },
      {
        "id": "punjabi-2",
        "title": "Aankhon Mein Base Ho Tum - Male Version",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Aankhon%20Mein%20Base%20Ho%20Tum%20-%20Male%20Version_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-2.jpg"
      },
      {
        "id": "punjabi-3",
        "title": "Aapke Pyaar Mein",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Aapke%20Pyaar%20Mein%20(From%20_Raaz_)_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-3.jpg"
      },
      {
        "id": "punjabi-4",
        "title": "Aapke Pyaar Mein Hum",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Aapke%20Pyaar%20Mein%20Hum_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-4.jpg"
      },
      {
        "id": "punjabi-5",
        "title": "Aaya Tere Dar Par",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Aaya%20Tere%20Dar%20Par_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-5.jpg"
      },
      {
        "id": "punjabi-6",
        "title": "Aaye Ho Meri Zindagi Mein - Female Version",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Aaye%20Ho%20Meri%20Zindagi%20Mein%20-%20Female%20Version_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-6.jpg"
      },
      {
        "id": "punjabi-7",
        "title": "Aaye Ho Meri Zindagi Mein - Male Version",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Aaye%20Ho%20Meri%20Zindagi%20Mein%20-%20Male%20Version_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-7.jpg"
      },
      {
        "id": "punjabi-8",
        "title": "Aayega Maza Ab Barsaat Ka",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Aayega%20Maza%20Ab%20Barsaat%20Ka%20(From%20_Andaaz_)_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-8.jpg"
      },
      {
        "id": "punjabi-9",
        "title": "Aksar Is Duniya Mein",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Aksar%20Is%20Duniya%20Mein_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-9.jpg"
      },
      {
        "id": "punjabi-10",
        "title": "Apnaa Mujhe Tu Lagaa",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Apnaa%20Mujhe%20Tu%20Lagaa_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-10.jpg"
      },
      {
        "id": "punjabi-11",
        "title": "Bahut Jatate Ho Pyar",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Bahut%20Jatate%20Ho%20Pyar_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-11.jpg"
      },
      {
        "id": "punjabi-12",
        "title": "Bahut Pyar Karte Hai - Female Version",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Bahut%20Pyar%20Karte%20Hai%20-%20Female%20Version_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-12.jpg"
      },
      {
        "id": "punjabi-13",
        "title": "Bahut Pyar Karte Hai - Male Version",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Bahut%20Pyar%20Karte%20Hai%20-%20Male%20Version_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-13.jpg"
      },
      {
        "id": "punjabi-14",
        "title": "Barsaat Ke Mausam Mein",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Barsaat%20Ke%20Mausam%20Mein_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-14.jpg"
      },
      {
        "id": "punjabi-15",
        "title": "Bhanware Ne Khilaya Phool",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Bhanware%20Ne%20Khilaya%20Phool_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-15.jpg"
      },
      {
        "id": "punjabi-16",
        "title": "Bin Tere Sanam",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Bin%20Tere%20Sanam_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-16.jpg"
      },
      {
        "id": "punjabi-17",
        "title": "Chand Se Parda",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Chand%20Se%20Parda_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-17.jpg"
      },
      {
        "id": "punjabi-18",
        "title": "Chhupana Bhi Nahin Aata",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Chhupana%20Bhi%20Nahin%20Aata%20(From%20_Baazigar_)_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-18.jpg"
      },
      {
        "id": "punjabi-19",
        "title": "Chhupana Bhi Nahin Aata",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Chhupana%20Bhi%20Nahin%20Aata%20-%20From%20_Baazigar-%20Hindi__spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-19.jpg"
      },
      {
        "id": "punjabi-20",
        "title": "Chithi Na Koi Sandesh-Jagjit Singh",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Chithi%20Na%20Koi%20Sandesh-Jagjit%20Singh_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-20.jpg"
      },
      {
        "id": "punjabi-21",
        "title": "Chori Chori Dil Tera",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Chori%20Chori%20Dil%20Tera_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-21.jpg"
      },
      {
        "id": "punjabi-22",
        "title": "Dekhne Walon Ne",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Dekhne%20Walon%20Ne%20-%20From%20_Chori%20Chori%20Chupke%20Chupke__spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-22.jpg"
      },
      {
        "id": "punjabi-23",
        "title": "Der Na Ho Jaye Kahin",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Der%20Na%20Ho%20Jaye%20Kahin_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-23.jpg"
      },
      {
        "id": "punjabi-24",
        "title": "Dheere Dheere Se Meri Zindagi Mein Aana",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Dheere%20Dheere%20Se%20Meri%20Zindagi%20Mein%20Aana_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-24.jpg"
      },
      {
        "id": "punjabi-25",
        "title": "Dil Hai Ke Manta Nahin (1)",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Dil%20Hai%20Ke%20Manta%20Nahin_spotdown.org%20(1).mp3",
        "artwork": "/image/artwork/punjabi-25.jpg"
      },
      {
        "id": "punjabi-26",
        "title": "Dil Hai Ke Manta Nahin",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Dil%20Hai%20Ke%20Manta%20Nahin_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-26.jpg"
      },
      {
        "id": "punjabi-27",
        "title": "Dil Hai Tumhaara",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Dil%20Hai%20Tumhaara_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-27.jpg"
      },
      {
        "id": "punjabi-28",
        "title": "Dil Ka Aalam",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Dil%20Ka%20Aalam%20(From%20_Aashiqui_)_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-28.jpg"
      },
      {
        "id": "punjabi-29",
        "title": "Dil Kehta Hai",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Dil%20Kehta%20Hai%20(From%20_Akele%20Hum%20Akele%20Tum_)_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-29.jpg"
      },
      {
        "id": "punjabi-30",
        "title": "Dil Kehta Hai",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Dil%20Kehta%20Hai_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-30.jpg"
      },
      {
        "id": "punjabi-31",
        "title": "Dil Laga Liya Maine",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Dil%20Laga%20Liya%20Maine_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-31.jpg"
      },
      {
        "id": "punjabi-32",
        "title": "Dil Ne Yeh Kaha Hain Dil Se",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Dil%20Ne%20Yeh%20Kaha%20Hain%20Dil%20Se%20-%20From%20_Dhadkan__spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-32.jpg"
      },
      {
        "id": "punjabi-33",
        "title": "Do Dil Mil Rahe Hai",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Do%20Dil%20Mil%20Rahe%20Hai_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-33.jpg"
      },
      {
        "id": "punjabi-34",
        "title": "Ek Mulaqat Zaroori Hai Sanam",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Ek%20Mulaqat%20Zaroori%20Hai%20Sanam_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-34.jpg"
      },
      {
        "id": "punjabi-35",
        "title": "Ek Sanam Chahiye Aashiqui Ke Liye (Female Version)",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Ek%20Sanam%20Chahiye%20Aashiqui%20Ke%20Liye%20(Female%20Version)_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-35.jpg"
      },
      {
        "id": "punjabi-36",
        "title": "Falak Dekhun",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Falak%20Dekhun_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-36.jpg"
      },
      {
        "id": "punjabi-37",
        "title": "Gali Mein Chand - Happy",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Gali%20Mein%20Chand%20-%20Happy_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-37.jpg"
      },
      {
        "id": "punjabi-38",
        "title": "Ghar Se Nikalte Hi",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Ghar%20Se%20Nikalte%20Hi_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-38.jpg"
      },
      {
        "id": "punjabi-39",
        "title": "Ghoonghat Ki Aadh Se",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Ghoonghat%20Ki%20Aadh%20Se_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-39.jpg"
      },
      {
        "id": "punjabi-40",
        "title": "Hum Dil De Chuke Sanam",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Hum%20Dil%20De%20Chuke%20Sanam_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-40.jpg"
      },
      {
        "id": "punjabi-41",
        "title": "Hum Tumko Nigahon Mein",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Hum%20Tumko%20Nigahon%20Mein_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-41.jpg"
      },
      {
        "id": "punjabi-42",
        "title": "Is Tarah Aashiqui Ka - Kumar Sanu Version",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Is%20Tarah%20Aashiqui%20Ka%20-%20Kumar%20Sanu%20Version_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-42.jpg"
      },
      {
        "id": "punjabi-43",
        "title": "Itna Main Chahoon",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Itna%20Main%20Chahoon%20(From%20_Raaz_)_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-43.jpg"
      },
      {
        "id": "punjabi-44",
        "title": "Jeena Sirf Merre Liye",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Jeena%20Sirf%20Merre%20Liye_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-44.jpg"
      },
      {
        "id": "punjabi-45",
        "title": "Jhanjharia - Male Version",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Jhanjharia%20-%20Male%20Version_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-45.jpg"
      },
      {
        "id": "punjabi-46",
        "title": "Jo Bhi Kasmein",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Jo%20Bhi%20Kasmein%20(From%20_Raaz_)_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-46.jpg"
      },
      {
        "id": "punjabi-47",
        "title": "Jo Bhi Kasmein",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Jo%20Bhi%20Kasmein_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-47.jpg"
      },
      {
        "id": "punjabi-48",
        "title": "Kahin Mujhe Pyar Hua Toh Nahin",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Kahin%20Mujhe%20Pyar%20Hua%20Toh%20Nahin_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-48.jpg"
      },
      {
        "id": "punjabi-49",
        "title": "Kisi Din Banoongi Main",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Kisi%20Din%20Banoongi%20Main_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-49.jpg"
      },
      {
        "id": "punjabi-50",
        "title": "Kitaben Bahut Si",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Kitaben%20Bahut%20Si%20(From%20_Baazigar_)_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-50.jpg"
      },
      {
        "id": "punjabi-51",
        "title": "Kitaben Bahut Si",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Kitaben%20Bahut%20Si_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-51.jpg"
      },
      {
        "id": "punjabi-52",
        "title": "Kitna Haseen Chehra",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Kitna%20Haseen%20Chehra%20(From%20_Dilwale_)_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-52.jpg"
      },
      {
        "id": "punjabi-53",
        "title": "Kitna Pyaara Hai (1)",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Kitna%20Pyaara%20Hai_spotdown.org%20(1).mp3",
        "artwork": "/image/artwork/punjabi-53.jpg"
      },
      {
        "id": "punjabi-54",
        "title": "Kitna Pyaara Hai",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Kitna%20Pyaara%20Hai_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-54.jpg"
      },
      {
        "id": "punjabi-55",
        "title": "Kitni Bechain Hoke",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Kitni%20Bechain%20Hoke_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-55.jpg"
      },
      {
        "id": "punjabi-56",
        "title": "Main Agar Saamne",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Main%20Agar%20Saamne%20(From%20_Raaz_)_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-56.jpg"
      },
      {
        "id": "punjabi-57",
        "title": "Main Agar Saamne",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Main%20Agar%20Saamne_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-57.jpg"
      },
      {
        "id": "punjabi-58",
        "title": "Main Duniya Bhula Doonga",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Main%20Duniya%20Bhula%20Doonga_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-58.jpg"
      },
      {
        "id": "punjabi-59",
        "title": "Mera Dil Bhi Kitna Pagal Hai",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Mera%20Dil%20Bhi%20Kitna%20Pagal%20Hai_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-59.jpg"
      },
      {
        "id": "punjabi-60",
        "title": "Meri Kismat Mein Tu Nahin Shayad",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Meri%20Kismat%20Mein%20Tu%20Nahin%20Shayad_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-60.jpg"
      },
      {
        "id": "punjabi-61",
        "title": "Meri Mehbooba",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Meri%20Mehbooba_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-61.jpg"
      },
      {
        "id": "punjabi-62",
        "title": "Mujhe Pyar Hua Allamiya",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Mujhe%20Pyar%20Hua%20Allamiya%20(From%20_Judaai_)_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-62.jpg"
      },
      {
        "id": "punjabi-63",
        "title": "Mujhse Mohabbat Ka",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Mujhse%20Mohabbat%20Ka_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-63.jpg"
      },
      {
        "id": "punjabi-64",
        "title": "Oodhni",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Oodhni_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-64.jpg"
      },
      {
        "id": "punjabi-65",
        "title": "Paas Woh Aane Lage",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Paas%20Woh%20Aane%20Lage_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-65.jpg"
      },
      {
        "id": "punjabi-66",
        "title": "Pardesi Pardesi",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Pardesi%20Pardesi_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-66.jpg"
      },
      {
        "id": "punjabi-67",
        "title": "Pehli Baar Mile Hain",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Pehli%20Baar%20Mile%20Hain_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-67.jpg"
      },
      {
        "id": "punjabi-68",
        "title": "Pehli Pehli Baar Mohabbat Ki Hai",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Pehli%20Pehli%20Baar%20Mohabbat%20Ki%20Hai%20(From%20_Sirf%20Tum_)_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-68.jpg"
      },
      {
        "id": "punjabi-69",
        "title": "Phool Maangu Na Bahaar Maangu",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Phool%20Maangu%20Na%20Bahaar%20Maangu_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-69.jpg"
      },
      {
        "id": "punjabi-70",
        "title": "Pyaar Se Pyar Hum",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Pyaar%20Se%20Pyar%20Hum_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-70.jpg"
      },
      {
        "id": "punjabi-71",
        "title": "Rab Kare",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Rab%20Kare_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-71.jpg"
      },
      {
        "id": "punjabi-72",
        "title": "Saajan Mera Us Paar Hai",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Saajan%20Mera%20Us%20Paar%20Hai_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-72.jpg"
      },
      {
        "id": "punjabi-73",
        "title": "Saaton Janam Main Tere",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Saaton%20Janam%20Main%20Tere_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-73.jpg"
      },
      {
        "id": "punjabi-74",
        "title": "Sajan Sajan Teri Dulhan",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Sajan%20Sajan%20Teri%20Dulhan_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-74.jpg"
      },
      {
        "id": "punjabi-75",
        "title": "Sheesha Ho Ya Dil Ho",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Sheesha%20Ho%20Ya%20Dil%20Ho_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-75.jpg"
      },
      {
        "id": "punjabi-76",
        "title": "Shikwa Nahin Kisi Se",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Shikwa%20Nahin%20Kisi%20Se_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-76.jpg"
      },
      {
        "id": "punjabi-77",
        "title": "Sochenge Tumhe Pyar",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Sochenge%20Tumhe%20Pyar%20(From%20_Deewana_)_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-77.jpg"
      },
      {
        "id": "punjabi-78",
        "title": "Sochenge Tumhe Pyar",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Sochenge%20Tumhe%20Pyar_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-78.jpg"
      },
      {
        "id": "punjabi-79",
        "title": "Tera Naam Liya",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Tera%20Naam%20Liya_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-79.jpg"
      },
      {
        "id": "punjabi-80",
        "title": "Tere Dar Par Sanam - Male Version",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Tere%20Dar%20Par%20Sanam%20-%20Male%20Version_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-80.jpg"
      },
      {
        "id": "punjabi-81",
        "title": "Teri Dulhan Sajaungi",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Teri%20Dulhan%20Sajaungi%20(From%20_Barsaat_)_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-81.jpg"
      },
      {
        "id": "punjabi-82",
        "title": "Teri Umeed Tera Intezar",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Teri%20Umeed%20Tera%20Intezar_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-82.jpg"
      },
      {
        "id": "punjabi-83",
        "title": "To Chalun",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/To%20Chalun%20-%20From%20_Border__spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-83.jpg"
      },
      {
        "id": "punjabi-84",
        "title": "Too Shayar Hai Main Teri Shayari",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Too%20Shayar%20Hai%20Main%20Teri%20Shayari%20(From%20_Saajan_)_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-84.jpg"
      },
      {
        "id": "punjabi-85",
        "title": "Too Shayar Hai Main Teri Shayari",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Too%20Shayar%20Hai%20Main%20Teri%20Shayari_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-85.jpg"
      },
      {
        "id": "punjabi-86",
        "title": "Tu Jo Hans Hans Ke",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Tu%20Jo%20Hans%20Hans%20Ke%20-%20From%20_Raja%20Bhaiya__spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-86.jpg"
      },
      {
        "id": "punjabi-87",
        "title": "Tu Meri Zindagi Hai",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Tu%20Meri%20Zindagi%20Hai_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-87.jpg"
      },
      {
        "id": "punjabi-88",
        "title": "Tu Pyar Hai Kisi Aur Ka",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Tu%20Pyar%20Hai%20Kisi%20Aur%20Ka%20(From%20_Dil%20Hai%20Ke%20Manta%20Nahin_)_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-88.jpg"
      },
      {
        "id": "punjabi-89",
        "title": "Tu Pyar Hai Kisi Aur Ka",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Tu%20Pyar%20Hai%20Kisi%20Aur%20Ka_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-89.jpg"
      },
      {
        "id": "punjabi-90",
        "title": "Tum Dil Ki Dhadkan Mein",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Tum%20Dil%20Ki%20Dhadkan%20Mein_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-90.jpg"
      },
      {
        "id": "punjabi-91",
        "title": "Tum Se Achcha Kaun Hai Chand Tare Phool",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Tum%20Se%20Achcha%20Kaun%20Hai%20Chand%20Tare%20Phool_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-91.jpg"
      },
      {
        "id": "punjabi-92",
        "title": "Tum To Thehre Pardesi",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Tum%20To%20Thehre%20Pardesi_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-92.jpg"
      },
      {
        "id": "punjabi-93",
        "title": "Tumhein Apna Banane Ki Kasam Khai Hai",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Tumhein%20Apna%20Banane%20Ki%20Kasam%20Khai%20Hai%20(From%20_Sadak_)_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-93.jpg"
      },
      {
        "id": "punjabi-94",
        "title": "Tumhein Apna Banane Ki Kasam Khai Hai",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Tumhein%20Apna%20Banane%20Ki%20Kasam%20Khai%20Hai_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-94.jpg"
      },
      {
        "id": "punjabi-95",
        "title": "Tumse Milne Ki Tamanna Hai",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Tumse%20Milne%20Ki%20Tamanna%20Hai_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-95.jpg"
      },
      {
        "id": "punjabi-96",
        "title": "Waada Raha Sanam",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Waada%20Raha%20Sanam%20(From%20_Khiladi_)_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-96.jpg"
      },
      {
        "id": "punjabi-97",
        "title": "Waada Raha Sanam",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Waada%20Raha%20Sanam_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-97.jpg"
      },
      {
        "id": "punjabi-98",
        "title": "Waadiye Ishq Se",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Waadiye%20Ishq%20Se%20(From%20_Rahbar_)_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-98.jpg"
      },
      {
        "id": "punjabi-99",
        "title": "Yeh Dua Hai Meri",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Yeh%20Dua%20Hai%20Meri_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-99.jpg"
      },
      {
        "id": "punjabi-100",
        "title": "Yeh Galiyan Yeh Chaubara",
        "artist": "SALIM MECHANIC",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/BOLLYWOOD/Yeh%20Galiyan%20Yeh%20Chaubara_spotdown.org.mp3",
        "artwork": "/image/artwork/punjabi-100.jpg"
      }
    ]
  },
  {
    "id": "bollywood",
    "title": "BOLLYWOOD",
    "name": "BOLLYWOOD",
    "slug": "bollywood",
    "description": "Filmy vibes & timeless hits",
    "tagline": "Filmy vibes & timeless hits",
    "background": "/image/bg/Bollywood_img.png",
    "image": "/image/bg/Bollywood_img.png",
    "logo": "/image/logo/Bollywood.png",
    "accentColor": "#9B2335",
    "accentColorRGB": "155, 35, 53",
    "song": {
      "title": "Aadat (1)",
      "artist": "BOLLYWOOD",
      "artwork": "/image/artwork/bollywood-1.jpg",
      "audio": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Aadat_spotdown.org%20(1).mp3",
      "duration": "4:00"
    },
    "tracks": [
      {
        "id": "bollywood-1",
        "title": "Aadat (1)",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Aadat_spotdown.org%20(1).mp3",
        "artwork": "/image/artwork/bollywood-1.jpg"
      },
      {
        "id": "bollywood-2",
        "title": "Aadat",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Aadat_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-2.jpg"
      },
      {
        "id": "bollywood-3",
        "title": "Aarzu (with Asim Azhar)",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Aarzu%20(with%20Asim%20Azhar)_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-3.jpg"
      },
      {
        "id": "bollywood-4",
        "title": "Aashiq Tera",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Aashiq%20Tera_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-4.jpg"
      },
      {
        "id": "bollywood-5",
        "title": "Ajab Si",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Ajab%20Si_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-5.jpg"
      },
      {
        "id": "bollywood-6",
        "title": "Apna Bana Le",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Apna%20Bana%20Le_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-6.jpg"
      },
      {
        "id": "bollywood-7",
        "title": "Bairan (1)",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Bairan_spotdown.org%20(1).mp3",
        "artwork": "/image/artwork/bollywood-7.jpg"
      },
      {
        "id": "bollywood-8",
        "title": "Bairan",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Bairan_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-8.jpg"
      },
      {
        "id": "bollywood-9",
        "title": "Barbaad",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Barbaad%20(From%20_Saiyaara_)_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-9.jpg"
      },
      {
        "id": "bollywood-10",
        "title": "Barsaat (1)",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Barsaat_spotdown.org%20(1).mp3",
        "artwork": "/image/artwork/bollywood-10.jpg"
      },
      {
        "id": "bollywood-11",
        "title": "Barsaat",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Barsaat_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-11.jpg"
      },
      {
        "id": "bollywood-12",
        "title": "Bewajah",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Bewajah_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-12.jpg"
      },
      {
        "id": "bollywood-13",
        "title": "Bheegi Si Bhaagi Si",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Bheegi%20Si%20Bhaagi%20Si_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-13.jpg"
      },
      {
        "id": "bollywood-14",
        "title": "Bin Tere",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Bin%20Tere_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-14.jpg"
      },
      {
        "id": "bollywood-15",
        "title": "Chhod Diya",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Chhod%20Diya_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-15.jpg"
      },
      {
        "id": "bollywood-16",
        "title": "Dhadak - Title Track",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Dhadak%20-%20Title%20Track_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-16.jpg"
      },
      {
        "id": "bollywood-17",
        "title": "Dil Diyan Gallan",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Dil%20Diyan%20Gallan_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-17.jpg"
      },
      {
        "id": "bollywood-18",
        "title": "Falak Tak",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Falak%20Tak_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-18.jpg"
      },
      {
        "id": "bollywood-19",
        "title": "Guzarish",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Guzarish_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-19.jpg"
      },
      {
        "id": "bollywood-20",
        "title": "Haan Tu Hain",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Haan%20Tu%20Hain_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-20.jpg"
      },
      {
        "id": "bollywood-21",
        "title": "Haareya",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Haareya_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-21.jpg"
      },
      {
        "id": "bollywood-22",
        "title": "Hasi - Male Version",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Hasi%20-%20Male%20Version_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-22.jpg"
      },
      {
        "id": "bollywood-23",
        "title": "Haule Haule",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Haule%20Haule_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-23.jpg"
      },
      {
        "id": "bollywood-24",
        "title": "Hosanna",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Hosanna_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-24.jpg"
      },
      {
        "id": "bollywood-25",
        "title": "Hum Tum",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Hum%20Tum_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-25.jpg"
      },
      {
        "id": "bollywood-26",
        "title": "Humko Humise Chura Lo",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Humko%20Humise%20Chura%20Lo_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-26.jpg"
      },
      {
        "id": "bollywood-27",
        "title": "Inaam (Ft. Badshah)",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Inaam%20(Ft.%20Badshah)_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-27.jpg"
      },
      {
        "id": "bollywood-28",
        "title": "Ishq Di Baajiyaan",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Ishq%20Di%20Baajiyaan_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-28.jpg"
      },
      {
        "id": "bollywood-29",
        "title": "Ishq Hai",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Ishq%20Hai_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-29.jpg"
      },
      {
        "id": "bollywood-30",
        "title": "Ishq Hua",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Ishq%20Hua_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-30.jpg"
      },
      {
        "id": "bollywood-31",
        "title": "Ishq Mubarak",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Ishq%20Mubarak_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-31.jpg"
      },
      {
        "id": "bollywood-32",
        "title": "Itni Si Baat Hain",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Itni%20Si%20Baat%20Hain_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-32.jpg"
      },
      {
        "id": "bollywood-33",
        "title": "Kabhi Jo Baadal Barse",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Kabhi%20Jo%20Baadal%20Barse_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-33.jpg"
      },
      {
        "id": "bollywood-34",
        "title": "Kalank - Title Track (1)",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Kalank%20-%20Title%20Track_spotdown.org%20(1).mp3",
        "artwork": "/image/artwork/bollywood-34.jpg"
      },
      {
        "id": "bollywood-35",
        "title": "Kalank - Title Track",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Kalank%20-%20Title%20Track_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-35.jpg"
      },
      {
        "id": "bollywood-36",
        "title": "Kasturi",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Kasturi%20(From%20_Amar%20Prem%20Ki%20Prem%20Kahani_)_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-36.jpg"
      },
      {
        "id": "bollywood-37",
        "title": "Kesariya",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Kesariya%20(From%20_Brahmastra_)_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-37.jpg"
      },
      {
        "id": "bollywood-38",
        "title": "Khuda Jaane",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Khuda%20Jaane_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-38.jpg"
      },
      {
        "id": "bollywood-39",
        "title": "Khulla Vehra",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Khulla%20Vehra_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-39.jpg"
      },
      {
        "id": "bollywood-40",
        "title": "Kya Mujhe Pyar Hai",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Kya%20Mujhe%20Pyar%20Hai_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-40.jpg"
      },
      {
        "id": "bollywood-41",
        "title": "Laapata",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Laapata_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-41.jpg"
      },
      {
        "id": "bollywood-42",
        "title": "Main Agar Kahoon",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Main%20Agar%20Kahoon_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-42.jpg"
      },
      {
        "id": "bollywood-43",
        "title": "Maiyya Mainu (1)",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Maiyya%20Mainu_spotdown.org%20(1).mp3",
        "artwork": "/image/artwork/bollywood-43.jpg"
      },
      {
        "id": "bollywood-44",
        "title": "Maiyya Mainu",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Maiyya%20Mainu_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-44.jpg"
      },
      {
        "id": "bollywood-45",
        "title": "Mann Mera",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Mann%20Mera%20(From%20_Table%20No.%2021_)_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-45.jpg"
      },
      {
        "id": "bollywood-46",
        "title": "Mat Aazma Re",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Mat%20Aazma%20Re_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-46.jpg"
      },
      {
        "id": "bollywood-47",
        "title": "Maula Mere Maula",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Maula%20Mere%20Maula_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-47.jpg"
      },
      {
        "id": "bollywood-48",
        "title": "Mere Haath Mein",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Mere%20Haath%20Mein_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-48.jpg"
      },
      {
        "id": "bollywood-49",
        "title": "Mitwa",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Mitwa_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-49.jpg"
      },
      {
        "id": "bollywood-50",
        "title": "My Dil Goes Mmmm",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/My%20Dil%20Goes%20Mmmm_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-50.jpg"
      },
      {
        "id": "bollywood-51",
        "title": "Neele Neele Ambar Par - Male Version",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Neele%20Neele%20Ambar%20Par%20-%20Male%20Version_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-51.jpg"
      },
      {
        "id": "bollywood-52",
        "title": "O Rangrez (1)",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/O%20Rangrez_spotdown.org%20(1).mp3",
        "artwork": "/image/artwork/bollywood-52.jpg"
      },
      {
        "id": "bollywood-53",
        "title": "O Rangrez",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/O%20Rangrez_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-53.jpg"
      },
      {
        "id": "bollywood-54",
        "title": "Pani Da Rang - Male Vocals",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Pani%20Da%20Rang%20-%20Male%20Vocals_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-54.jpg"
      },
      {
        "id": "bollywood-55",
        "title": "Pee Loon",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Pee%20Loon_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-55.jpg"
      },
      {
        "id": "bollywood-56",
        "title": "Phir Kabhi",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Phir%20Kabhi_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-56.jpg"
      },
      {
        "id": "bollywood-57",
        "title": "Raanjhan",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Raanjhan%20(From%20_Do%20Patti_)_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-57.jpg"
      },
      {
        "id": "bollywood-58",
        "title": "Ranjha",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Ranjha%20(From%20_Shershaah_)_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-58.jpg"
      },
      {
        "id": "bollywood-59",
        "title": "Saathiya",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Saathiya_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-59.jpg"
      },
      {
        "id": "bollywood-60",
        "title": "Sahiba",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Sahiba_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-60.jpg"
      },
      {
        "id": "bollywood-61",
        "title": "Saibo (1)",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Saibo_spotdown.org%20(1).mp3",
        "artwork": "/image/artwork/bollywood-61.jpg"
      },
      {
        "id": "bollywood-62",
        "title": "Saibo",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Saibo_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-62.jpg"
      },
      {
        "id": "bollywood-63",
        "title": "Saiyaara",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Saiyaara%20(From%20_Saiyaara_)_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-63.jpg"
      },
      {
        "id": "bollywood-64",
        "title": "Sanam Teri Kasam",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Sanam%20Teri%20Kasam_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-64.jpg"
      },
      {
        "id": "bollywood-65",
        "title": "Saudebazi (Encore)",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Saudebazi%20(Encore)_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-65.jpg"
      },
      {
        "id": "bollywood-66",
        "title": "Shayad",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Shayad_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-66.jpg"
      },
      {
        "id": "bollywood-67",
        "title": "Sheesha - Aakhya Mai Aakh Ghali Jo Bairan",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Sheesha%20-%20Aakhya%20Mai%20Aakh%20Ghali%20Jo%20Bairan_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-67.jpg"
      },
      {
        "id": "bollywood-68",
        "title": "Soch Na Sake",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Soch%20Na%20Sake_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-68.jpg"
      },
      {
        "id": "bollywood-69",
        "title": "Soniyo",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Soniyo_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-69.jpg"
      },
      {
        "id": "bollywood-70",
        "title": "Suraj Hua Maddham",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Suraj%20Hua%20Maddham_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-70.jpg"
      },
      {
        "id": "bollywood-71",
        "title": "Tera Chehra",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Tera%20Chehra_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-71.jpg"
      },
      {
        "id": "bollywood-72",
        "title": "Tera Deedar Hua - From the Heart",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Tera%20Deedar%20Hua%20-%20From%20the%20Heart_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-72.jpg"
      },
      {
        "id": "bollywood-73",
        "title": "Tera Hone Laga Hoon",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Tera%20Hone%20Laga%20Hoon_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-73.jpg"
      },
      {
        "id": "bollywood-74",
        "title": "Tere Bin",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Tere%20Bin_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-74.jpg"
      },
      {
        "id": "bollywood-75",
        "title": "Tere Bina (1)",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Tere%20Bina_spotdown.org%20(1).mp3",
        "artwork": "/image/artwork/bollywood-75.jpg"
      },
      {
        "id": "bollywood-76",
        "title": "Tere Bina",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Tere%20Bina_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-76.jpg"
      },
      {
        "id": "bollywood-77",
        "title": "Tere Hawaale",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Tere%20Hawaale%20(From%20_Laal%20Singh%20Chaddha_)_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-77.jpg"
      },
      {
        "id": "bollywood-78",
        "title": "Tere Ho Ke Rahenge",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Tere%20Ho%20Ke%20Rahenge_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-78.jpg"
      },
      {
        "id": "bollywood-79",
        "title": "Tere Naina (1)",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Tere%20Naina_spotdown.org%20(1).mp3",
        "artwork": "/image/artwork/bollywood-79.jpg"
      },
      {
        "id": "bollywood-80",
        "title": "Tere Naina",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Tere%20Naina_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-80.jpg"
      },
      {
        "id": "bollywood-81",
        "title": "Teri Deewani",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Teri%20Deewani_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-81.jpg"
      },
      {
        "id": "bollywood-82",
        "title": "Teri Jhuki Nazar",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Teri%20Jhuki%20Nazar_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-82.jpg"
      },
      {
        "id": "bollywood-83",
        "title": "Teri Meri Kahaani",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Teri%20Meri%20Kahaani_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-83.jpg"
      },
      {
        "id": "bollywood-84",
        "title": "Teri Ore",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Teri%20Ore_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-84.jpg"
      },
      {
        "id": "bollywood-85",
        "title": "Thoda Thoda Pyaar (1)",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Thoda%20Thoda%20Pyaar_spotdown.org%20(1).mp3",
        "artwork": "/image/artwork/bollywood-85.jpg"
      },
      {
        "id": "bollywood-86",
        "title": "Thoda Thoda Pyaar",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Thoda%20Thoda%20Pyaar_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-86.jpg"
      },
      {
        "id": "bollywood-87",
        "title": "Tujh Mein Rab Dikhta Hai",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Tujh%20Mein%20Rab%20Dikhta%20Hai_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-87.jpg"
      },
      {
        "id": "bollywood-88",
        "title": "Tum Ho Mera Pyar",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Tum%20Ho%20Mera%20Pyar_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-88.jpg"
      },
      {
        "id": "bollywood-89",
        "title": "Tum Jo Aaye",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Tum%20Jo%20Aaye_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-89.jpg"
      },
      {
        "id": "bollywood-90",
        "title": "Tum Kya Mile",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Tum%20Kya%20Mile%20(From%20_Rocky%20Aur%20Rani%20Kii%20Prem%20Kahaani_)_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-90.jpg"
      },
      {
        "id": "bollywood-91",
        "title": "Tum Mile - Love Reprise",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Tum%20Mile%20-%20Love%20Reprise_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-91.jpg"
      },
      {
        "id": "bollywood-92",
        "title": "Tum Se Hi",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Tum%20Se%20Hi_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-92.jpg"
      },
      {
        "id": "bollywood-93",
        "title": "Tum Tak",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Tum%20Tak%20(From%20_Raanjhanaa_)_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-93.jpg"
      },
      {
        "id": "bollywood-94",
        "title": "Tumhi Dekho Naa",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Tumhi%20Dekho%20Naa_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-94.jpg"
      },
      {
        "id": "bollywood-95",
        "title": "Vaaroon",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Vaaroon_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-95.jpg"
      },
      {
        "id": "bollywood-96",
        "title": "Woh Lamhe Woh Baatein (1)",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Woh%20Lamhe%20Woh%20Baatein_spotdown.org%20(1).mp3",
        "artwork": "/image/artwork/bollywood-96.jpg"
      },
      {
        "id": "bollywood-97",
        "title": "Woh Lamhe Woh Baatein",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Woh%20Lamhe%20Woh%20Baatein_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-97.jpg"
      },
      {
        "id": "bollywood-98",
        "title": "Zara Zara",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Zara%20Zara_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-98.jpg"
      },
      {
        "id": "bollywood-99",
        "title": "Zehnaseeb",
        "artist": "BOLLYWOOD",
        "duration": "4:00",
        "audioSrc": "https://pub-3a88fa4a48af4a8e8f53bd33d3b5cedd.r2.dev/Saleem%20Mistry/Zehnaseeb_spotdown.org.mp3",
        "artwork": "/image/artwork/bollywood-99.jpg"
      }
    ]
  }
];

export function getPlaylistById(id: string): Playlist | undefined {
  return playlists.find((p) => p.id === id);
}

export function getPlaylistBySlug(slug: string): Playlist | undefined {
  return playlists.find((p) => p.slug === slug || p.id === slug);
}
