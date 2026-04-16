import { ApolloServer } from "@apollo/server";
import { startServerAndCreateNextHandler } from "@as-integrations/next";
import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";

const typeDefs = `#graphql
  type Incident {
    id: ID!
    description: String!
    machineName: String!
    severity: String!
    createdAt: String!
    status: String!
    typeOfOccurrence: String!
  }

  type Query {
    lastIncidents(limit: Int): [Incident!]!
  }

  type Mutation {
    createIncident(
      description: String!
      machineName: String!
      severity: String!
      typeOfOccurrence: String!
    ): Incident!
  }
`;

const resolvers = {
  Query: {
    lastIncidents: async (_: any, { limit }: { limit?: number }) => {
      const incidents = await prisma.incident.findMany({
        take: limit || 5,
        orderBy: { createdAt: "desc" },
      });

      return incidents.map(inc => ({
        ...inc,
        createdAt: inc.createdAt.toISOString()
      }));
    },
  },
  Mutation: {
    createIncident: async (_: any, args: any) => {
      const incident = await prisma.incident.create({
        data: {
          description: args.description,
          machineName: args.machineName,
          severity: args.severity,
          typeOfOccurrence: args.typeOfOccurrence,
        },
      });
      return {
        ...incident,
        createdAt: incident.createdAt.toISOString()
      };
    },
  },
};

const server = new ApolloServer({
  typeDefs,
  resolvers,
});

const handler = startServerAndCreateNextHandler<NextRequest>(server);

export { handler as GET, handler as POST };