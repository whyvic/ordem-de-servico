"use client";

import { useState } from "react";
import { useRouter } from "next/navigation"; 
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function CreateIncidentModal() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  const handleSubmit = async (formData: FormData) => {
    const mutation = `
      mutation CreateIncident($description: String!, $machineName: String!, $severity: String!, $typeOfOccurrence: String!) {
        createIncident(description: $description, machineName: $machineName, severity: $severity, typeOfOccurrence: $typeOfOccurrence) {
          id
        }
      }
    `;

    const variables = {
      machineName: formData.get("machineName"),
      typeOfOccurrence: formData.get("typeOfOccurrence"),
      severity: formData.get("severity"),
      description: formData.get("description"),
    };

    try {
      const response = await fetch("/api/graphql", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: mutation, variables }),
      });

      const result = await response.json();

      if (result.errors) {
        throw new Error("Erro retornado pelo GraphQL");
      }

      toast.success("Ordem de serviço criada com sucesso!");
      setOpen(false);
      router.refresh();
    } catch (error) {
      toast.error("Erro ao criar a ordem de serviço. Verifique os dados.");
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="default">Nova Ordem de Serviço</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <form action={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Nova Ordem de Serviço</DialogTitle>
            <DialogDescription>
              Preencha os detalhes abaixo para registrar um novo incidente.
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="machineName">Máquina *</Label>
              <Select name="machineName" required>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione a máquina" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Esteira 1">Esteira 1</SelectItem>
                  <SelectItem value="Esteira 2">Esteira 2</SelectItem>
                  <SelectItem value="Esteira 3">Esteira 3</SelectItem>
                  <SelectItem value="Esteira 4">Esteira 4</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="typeOfOccurrence">Motivo *</Label>
              <Input id="typeOfOccurrence" name="typeOfOccurrence" placeholder="Ex: Falha no sensor" required />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="severity">Severidade</Label>
              <Select name="severity" defaultValue="Média">
                <SelectTrigger>
                  <SelectValue placeholder="Selecione..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Baixa">Baixa</SelectItem>
                  <SelectItem value="Média">Média</SelectItem>
                  <SelectItem value="Alta">Alta</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="description">Descrição do Serviço *</Label>
              <Textarea 
                id="description" 
                name="description" 
                placeholder="Descreva detalhadamente o problema..." 
                required 
              />
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit">Criar Ordem</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}