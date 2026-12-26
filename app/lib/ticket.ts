// app/lib/ticket.ts
import { baseUrl } from "@/app/utils/config";
import {
  PaginatedResponse,
  SupportTicketOut,
  SupportTicketMessageOut,
} from "@/app/types/ticket.type";
import { UserMini } from "../types/user.type";

export const ticketApi = {
  async list(
    accessToken: string,
    page = 1,
  ): Promise<PaginatedResponse<SupportTicketOut>> {
    const res = await fetch(
      `${baseUrl}/ticket/show_subject_ticket/?page=${page}`,
      {
        headers: { Authorization: `Bearer ${accessToken}` },
        cache: "no-store",
      },
    );
    if (!res.ok) throw new Error(`Failed to fetch tickets: ${res.status}`);
    return res.json();
  },

  async messages(
    accessToken: string,
    ticketId: number,
    page = 1,
  ): Promise<PaginatedResponse<SupportTicketMessageOut>> {
    const res = await fetch(
      `${baseUrl}/ticket/create_subject_ticket/${ticketId}/message/?page=${page}`,
      {
        headers: { Authorization: `Bearer ${accessToken}` },
        cache: "no-store",
      },
    );
    if (!res.ok) throw new Error(`Failed to fetch messages: ${res.status}`);
    return res.json();
  },
};

export const userApi = {
  async usersBatch(accessToken: string, ids: number[]): Promise<UserMini[]> {
    if (ids.length === 0) return [];
    const unique = [...new Set(ids)];
    const res = await fetch(
      `${baseUrl}/auth/users_batch/?ids=${unique.join(",")}`,
      {
        headers: { Authorization: `Bearer ${accessToken}` },
        cache: "no-store",
      },
    );
    if (!res.ok) return [];
    return res.json();
  },
};
