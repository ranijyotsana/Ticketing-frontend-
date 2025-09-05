export type Role = 'CUSTOMER'|'AGENT'|'ADMIN'
export interface User { id:string; username:string; name:string; email:string; role:Role }
export type Priority = 'LOW'|'MEDIUM'|'HIGH'|'URGENT'
export type Status = 'OPEN'|'IN_PROGRESS'|'RESOLVED'|'CLOSED'|'PENDING'
export interface Ticket { id:string; subject:string; description:string; status:Status; priority:Priority; assigneeId?:string|null; creatorId:string; tags:string[]; createdAt:string; updatedAt:string }
export interface Message { id:string; ticketId:string; senderId:string; body:string; createdAt:string }
