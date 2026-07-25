import { Controller, Get, Header } from '@nestjs/common';
import { deliveryContract } from '@delivery-comms/contracts';
import { generateOpenApi } from '@ts-rest/open-api';

const openApiDocument = generateOpenApi(
  deliveryContract,
  {
    info: {
      description:
        'Personalised communication for upcoming cat-food deliveries',
      title: 'Delivery Comms API',
      version: '1.0.0',
    },
    servers: [{ url: 'http://localhost:3000' }],
  },
  {
    setOperationId: true,
  },
);

const scalarDocument = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Delivery Comms API Reference</title>
  </head>
  <body>
    <div id="app"></div>
    <script src="https://cdn.jsdelivr.net/npm/@scalar/api-reference@1.63.0"></script>
    <script>
      Scalar.createApiReference("#app", {
        url: "/openapi.json",
      });
    </script>
  </body>
</html>`;

@Controller()
export class ApiDocsController {
  @Get('openapi.json')
  getOpenApiDocument() {
    return openApiDocument;
  }

  @Get('docs')
  @Header('Content-Type', 'text/html; charset=utf-8')
  getScalarDocument(): string {
    return scalarDocument;
  }
}
