export interface IListItem {
  Id: number;
  Title: string;        // Nombre Completo
  DNI: number;
  Sector: string;       // El globito de color (Cajas, Depósito, etc.)
  Fecha_x0020_ingreso?: string; // Las fechas en SharePoint suelen tener este nombre interno
  Correo: string;
  Telefono?: string;    // O number, dependiendo de cómo lo creaste
  Activo?: boolean;     // Para el check (v)
  PIN?: number;         // El código de 4 dígitos
  
  // Estos los tenías antes, podés dejarlos si los usás en otra lista
  Description?: string;
  Status?: string;
  AssignedTo?: string;
}