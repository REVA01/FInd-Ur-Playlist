import NextAuth, { Session } from "next-auth"
import { JWT } from "next-auth/jwt"
import SpotifyProvider from "next-auth/providers/spotify"

interface ExtendedSession extends Session {
  accessToken?: unknown;
}

interface ExtendedToken extends JWT {
  accessToken?: unknown;
}

const handler = NextAuth({
  providers: [
    SpotifyProvider({
      clientId: process.env.SPOTIFY_CLIENT_ID || "",
      clientSecret: process.env.SPOTIFY_CLIENT_SECRET || "",
      authorization: "https://accounts.spotify.com/authorize?scope=streaming user-read-email user-read-private user-modify-playback-state user-read-playback-state"
    })
  ],
  callbacks: {
    async jwt({ token, account }) {
      if (account) {
        token.accessToken = account.access_token
      }
      return token
    },
    async session({ session, token }) {
      (session as ExtendedSession).accessToken = (token as ExtendedToken).accessToken;
      return session;
    }
  }
})

export { handler as GET, handler as POST }
