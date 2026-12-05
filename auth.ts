import NextAuth from "next-auth";
import PostgreseAdapter from "@auth/pg-adapter"
import { pool } from "@/lib/db";
import GoogleProvider from "next-auth/providers/google";
import GithubProvider from "next-auth/providers/github";

export const {handlers, auth, signIn, signOut} = NextAuth({
    adapter: PostgreseAdapter(pool),
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID as string,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET as string
        }),
        GithubProvider({
            clientId: process.env.GITHUB_CLIENT_ID as string,
            clientSecret: process.env.GITHUB_CLIENT_SECRET as string
        })
    ],

    session: {
        strategy: "jwt",
        maxAge: 7*24*60*60,
        updateAge: 24*60*60
    },
    callbacks: {
        async jwt({token, user}){
            if(user){
                token.id = user.id;
            }
            return token
        },

        async session({session, token}){
            if(token){
                session.user.id = token.id as string;
            }
            return session
        }
    },
    pages: {
        signIn: "/login",
        signOut: "/logout",
    }
})