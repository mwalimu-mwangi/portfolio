import {
  users,
  skills,
  projects,
  pricingTiers,
  contactMessages,
  type User,
  type UpsertUser,
  type Skill,
  type InsertSkill,
  type Project,
  type InsertProject,
  type PricingTier,
  type InsertPricingTier,
  type ContactMessage,
  type InsertContactMessage,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, asc } from "drizzle-orm";

export interface IStorage {
  // User operations - required for Replit Auth
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Skills operations
  getSkills(): Promise<Skill[]>;
  getSkillsByCategory(category: string): Promise<Skill[]>;
  createSkill(skill: InsertSkill): Promise<Skill>;
  updateSkill(id: string, skill: Partial<InsertSkill>): Promise<Skill | null>;
  deleteSkill(id: string): Promise<void>;
  
  // Projects operations
  getProjects(): Promise<Project[]>;
  getFeaturedProjects(): Promise<Project[]>;
  createProject(project: InsertProject): Promise<Project>;
  updateProject(id: string, project: Partial<InsertProject>): Promise<Project | null>;
  deleteProject(id: string): Promise<void>;
  
  // Pricing operations
  getPricingTiers(): Promise<PricingTier[]>;
  getPricingTiersByCategory(category: string): Promise<PricingTier[]>;
  createPricingTier(tier: InsertPricingTier): Promise<PricingTier>;
  updatePricingTier(id: string, tier: Partial<InsertPricingTier>): Promise<PricingTier | null>;
  deletePricingTier(id: string): Promise<void>;
  
  // Contact messages operations
  getContactMessages(): Promise<ContactMessage[]>;
  getContactMessage(id: string): Promise<ContactMessage | undefined>;
  createContactMessage(message: InsertContactMessage): Promise<ContactMessage>;
  updateContactMessage(id: string, updates: Partial<ContactMessage>): Promise<ContactMessage | null>;
  deleteContactMessage(id: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  // User operations - required for Replit Auth
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }
  
  // Skills operations
  async getSkills(): Promise<Skill[]> {
    return await db.select().from(skills).orderBy(asc(skills.category), asc(skills.name));
  }
  
  async getSkillsByCategory(category: string): Promise<Skill[]> {
    return await db.select().from(skills).where(eq(skills.category, category)).orderBy(asc(skills.name));
  }
  
  async createSkill(skill: InsertSkill): Promise<Skill> {
    const [newSkill] = await db.insert(skills).values(skill).returning();
    return newSkill;
  }
  
  async updateSkill(id: string, skillData: Partial<InsertSkill>): Promise<Skill | null> {
    const [updatedSkill] = await db
      .update(skills)
      .set({ ...skillData, updatedAt: new Date() })
      .where(eq(skills.id, id))
      .returning();
    return updatedSkill || null;
  }
  
  async deleteSkill(id: string): Promise<void> {
    await db.delete(skills).where(eq(skills.id, id));
  }
  
  // Projects operations
  async getProjects(): Promise<Project[]> {
    return await db.select().from(projects).orderBy(desc(projects.createdAt));
  }
  
  async getFeaturedProjects(): Promise<Project[]> {
    return await db.select().from(projects).where(eq(projects.featured, true)).orderBy(desc(projects.createdAt));
  }
  
  async createProject(project: InsertProject): Promise<Project> {
    const [newProject] = await db.insert(projects).values(project).returning();
    return newProject;
  }
  
  async updateProject(id: string, projectData: Partial<InsertProject>): Promise<Project | null> {
    const [updatedProject] = await db
      .update(projects)
      .set({ ...projectData, updatedAt: new Date() })
      .where(eq(projects.id, id))
      .returning();
    return updatedProject || null;
  }
  
  async deleteProject(id: string): Promise<void> {
    await db.delete(projects).where(eq(projects.id, id));
  }
  
  // Pricing operations
  async getPricingTiers(): Promise<PricingTier[]> {
    return await db.select().from(pricingTiers).orderBy(asc(pricingTiers.category), asc(pricingTiers.displayOrder));
  }
  
  async getPricingTiersByCategory(category: string): Promise<PricingTier[]> {
    return await db.select().from(pricingTiers).where(eq(pricingTiers.category, category)).orderBy(asc(pricingTiers.displayOrder));
  }
  
  async createPricingTier(tier: InsertPricingTier): Promise<PricingTier> {
    const [newTier] = await db.insert(pricingTiers).values(tier).returning();
    return newTier;
  }
  
  async updatePricingTier(id: string, tierData: Partial<InsertPricingTier>): Promise<PricingTier | null> {
    const [updatedTier] = await db
      .update(pricingTiers)
      .set({ ...tierData, updatedAt: new Date() })
      .where(eq(pricingTiers.id, id))
      .returning();
    return updatedTier || null;
  }
  
  async deletePricingTier(id: string): Promise<void> {
    await db.delete(pricingTiers).where(eq(pricingTiers.id, id));
  }
  
  // Contact messages operations
  async getContactMessages(): Promise<ContactMessage[]> {
    return await db.select().from(contactMessages).orderBy(desc(contactMessages.createdAt));
  }
  
  async getContactMessage(id: string): Promise<ContactMessage | undefined> {
    const [message] = await db.select().from(contactMessages).where(eq(contactMessages.id, id));
    return message;
  }
  
  async createContactMessage(message: InsertContactMessage): Promise<ContactMessage> {
    const [newMessage] = await db.insert(contactMessages).values(message).returning();
    return newMessage;
  }
  
  async updateContactMessage(id: string, updates: Partial<ContactMessage>): Promise<ContactMessage | null> {
    const [updatedMessage] = await db
      .update(contactMessages)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(contactMessages.id, id))
      .returning();
    return updatedMessage || null;
  }
  
  async deleteContactMessage(id: string): Promise<void> {
    await db.delete(contactMessages).where(eq(contactMessages.id, id));
  }
}

export const storage = new DatabaseStorage();