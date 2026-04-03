import { WebPartContext } from '@microsoft/sp-webpart-base';
import { SPHttpClient, SPHttpClientResponse } from '@microsoft/sp-http';

export class SPServices {
  private context: WebPartContext;

  constructor(context: WebPartContext) {
    this.context = context;
  }

  // Usamos 'Promise<any>' para que sea más flexible y no te de error de tipos
  public async getListData(listName?: string): Promise<any> {
    // Validamos que el contexto exista para evitar el error de 'pageContext'
    if (!this.context || !this.context.pageContext) {
      console.error("El contexto no está definido correctamente.");
      return [];
    }

    try {
      // Armamos la URL apuntando a la lista específica
     // Usamos el ID exacto que me pasaste: 52f3b22d-3aaa-43b4-9f52-397e4ac0b246
    const url = `${this.context.pageContext.web.absoluteUrl}/_api/web/lists(guid'52f3b22d-3aaa-43b4-9f52-397e4ac0b246')/items`;
      
      const response: SPHttpClientResponse = await this.context.spHttpClient.get(
        url, 
        SPHttpClient.configurations.v1
      );

      if (response.ok) {
        const data = await response.json();
        // SharePoint devuelve los datos dentro de una propiedad llamada 'value'
        return data.value; 
      } else {
        const errorText = await response.text();
        console.error("Error en la respuesta de SharePoint:", errorText);
        return [];
      }
    } catch (error) {
      console.error("Error al conectar con SharePoint:", error);
      return [];
    }
  }
}