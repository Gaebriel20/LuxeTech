import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://zaoldewqvmqxkollpmzq.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inphb2xkZXdxdm1xeGtvbGxwbXpxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzkxOTQ0MjQsImV4cCI6MjA5NDc3MDQyNH0.lACegcVOP6qvkzzT6uoez_KiWLxarcJyhvIziF18FeY';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function checkProducts() {
  const { data, error } = await supabase.from('products').select('*');
  console.log('Products Error:', error);
  console.log('Products:', data);
}

checkProducts();
