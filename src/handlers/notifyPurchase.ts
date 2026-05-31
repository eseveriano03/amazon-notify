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
        const { userId, orderId } = body;

        if (!userId || !orderId) {
            return badRequest("Se requiere userId y orderId para notificar la compra");
        }

        console.log(`[NOTIFY] Enviando recibo de orden ${orderId} al usuario ${userId}`);

        return ok({ message: "Notificación de compra enviada con éxito", orderId });
    } catch (error) {
        console.error("Error en notifyPurchase:", error);
        return internalError();
    }
}

export const notifyPurchase = withCors(handler);