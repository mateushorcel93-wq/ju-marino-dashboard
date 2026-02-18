"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";

export default function Home() {
  const [contacts, setContacts] = useState([]);

  async function fetchContacts() {
    const { data, error } = await supabase
      .from("contacts")
      .select("*");

    if (error) {
      console.log("Erro:", error);
    } else {
      setContacts(data);
    }
  }

  async function createContact() {
    const { data, error } = await supabase
      .from("contacts")
      .insert([
        {
          name: "Teste Cliente",
          phone: "11999999999",
          source: "manual"
        }
      ]);

    if (error) {
      console.log("Erro ao inserir:", error);
    } else {
      fetchContacts();
    }
  }

  useEffect(() => {
    fetchContacts();
  }, []);

  return (
    <div style={{ padding: 40 }}>
      <h1>Dashboard Ju Marino</h1>

      <button onClick={createContact}>
        Criar Contato Teste
      </button>

      <pre>{JSON.stringify(contacts, null, 2)}</pre>
    </div>
  );
}
