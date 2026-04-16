import { CreateIncidentModal } from "@/components/CreateIncidentModal";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

async function getLatestIncidents() {
  const query = `
    query LastIncidents($limit: Int) {
      lastIncidents(limit: $limit) {
        id
        machineName
        severity
        status
        typeOfOccurrence
        description
        createdAt
      }
    }
  `;

  try {
    const res = await fetch("http://127.0.0.1:3000/api/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query, variables: { limit: 5 } }),
      cache: "no-store",
    });

    const json = await res.json();
    return json.data?.lastIncidents || [];
  } catch (error) {
    console.error("Erro de conexão:", error);
    return []; 
  }
}

export default async function OrdersPage() {
  const incidents = await getLatestIncidents();

  return (
    <main className="max-w-7xl mx-auto p-8">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Ordens de Serviço</h1>
          <p className="text-muted-foreground">Listagem dos últimos 5 incidentes registrados.</p>
        </div>
        
        <CreateIncidentModal />
      </div>

      <div className="border rounded-lg bg-white shadow-sm overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead>Máquina</TableHead>
              <TableHead>Severidade</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Motivo</TableHead>
              <TableHead className="w-[300px]">Descrição</TableHead>
              <TableHead>Criado em</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {incidents.map((incident: any) => (
              <TableRow key={incident.id}>
                <TableCell className="font-medium">{incident.machineName}</TableCell>
                <TableCell>
                  <Badge variant={incident.severity === "Alta" ? "destructive" : "secondary"}>
                    {incident.severity}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge variant="outline">{incident.status}</Badge>
                </TableCell>
                <TableCell>{incident.typeOfOccurrence}</TableCell>
                <TableCell className="max-w-[300px] truncate" title={incident.description}>
                  {incident.description}
                </TableCell>
                <TableCell>
                  {new Date(incident.createdAt).toLocaleDateString("pt-BR")}
                </TableCell>
              </TableRow>
            ))}

            {incidents.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-10 text-muted-foreground">
                  Nenhum incidente encontrado no sistema.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </main>
  );
}