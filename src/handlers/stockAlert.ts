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
        const { productId, productName } = body;

        if (!productId || !productName) {
            return badRequest("Se requiere productId y productName");
        }

        console.log(`[ALERT] El producto ${productName} (ID: ${productId}) se ha agotado.`);

        return ok({ message: "Alerta de stock agotado enviada con éxito", productId });
    } catch (error) {
        console.error("Error en stockAlert:", error);
        return internalError();
    }
}

export const stockAlert = withCors(handler);