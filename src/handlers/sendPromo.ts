import { APIGatewayProxyEvent, APIGatewayProxyResult } from "aws-lambda";
import { ok, badRequest, internalError, forbidden } from "../lib/response";
import { withCors } from "../common/cors";

async function handler(event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> {
    try {
        
        const callerRole = event.requestContext.authorizer?.role;
        if (callerRole !== "buyer") {
            return forbidden("Acceso denegado: Esta acción es exclusiva para compradores.");
        }

        const body = JSON.parse(event.body ?? "{}");
        const { promoCode, discount } = body;

        if (!promoCode || !discount) {
            return badRequest("Se requiere promoCode y discount");
        }

        console.log(`[PROMO] Lanzando campaña: Código ${promoCode} con ${discount}% de descuento`);

        return ok({ message: "Promociones enviadas a todos los usuarios", promoCode });
    } catch (error) {
        console.error("Error en sendPromo:", error);
        return internalError();
    }
}

export const sendPromo = withCors(handler);