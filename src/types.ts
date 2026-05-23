/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Shared Interfaces and Types

export interface LungCondition {
  id: string;
  name: string;
  scientificName?: string;
  brief: string;
  overview: string;
  symptoms: string[];
  riskFactors: string[];
  prevention: string[];
  statistic: string;
  statisticDesc: string;
  imageUrl: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: {
    text: string;
    score: number;
    tip: string;
  }[];
}

export interface Article {
  id: string;
  title: string;
  category: "TBC" | "Pneumonia" | "Asma" | "Umum";
  readTime: string;
  date: string;
  excerpt: string;
  content: string[];
  imageUrl: string;
  likes: number;
}

export interface MedicalClinic {
  id: string;
  name: string;
  city: "Jakarta" | "Surabaya" | "Bandung" | "Medan" | "Semarang" | "Yogyakarta";
  type: "Rumah Sakit" | "Puskesmas" | "Klinik Spesialis" | "Sanatorium";
  address: string;
  phone: string;
  features: string[];
  rating: number;
  latitude: number;
  longitude: number;
}

export interface Developer {
  name: string;
  role: string;
  avatarUrl: string;
  bio: string;
  skills: string[];
}
