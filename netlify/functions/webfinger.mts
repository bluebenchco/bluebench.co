const ISSUER_REL = "http://openid.net/specs/connect/1.0/issuer";
const ISSUER = "https://id.bluebench.co";

export default async (request: Request) => {
  const resource = new URL(request.url).searchParams.get("resource");

  if (!resource) {
    return new Response("Bad request", { status: 400 });
  }

  const formatted = resource.toLowerCase();

  if (!formatted.startsWith("acct:") || !formatted.endsWith("@bluebench.co")) {
    return new Response("Not found", { status: 404 });
  }

  return Response.json(
    {
      subject: resource,
      links: [
        {
          rel: ISSUER_REL,
          href: ISSUER,
        },
      ],
    },
    {
      headers: {
        "Content-Type": "application/jrd+json",
        "Access-Control-Allow-Origin": "*",
      },
    },
  );
};

export const config = {
  path: "/.well-known/webfinger",
};
