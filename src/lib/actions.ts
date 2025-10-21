'use server';

import { z } from 'zod';

const orderSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  phone: z.string().optional(),
  dessert: z.string().min(3, { message: 'Please specify the dessert.' }),
  details: z.string().min(10, { message: 'Please provide at least 10 characters of detail.' }),
  date: z.date({ required_error: 'Please select a desired date.' }),
});

export type OrderState = {
  errors?: {
    name?: string[];
    email?: string[];
    phone?: string[];
    dessert?: string[];
    details?: string[];
    date?: string[];
  };
  message?: string | null;
};

export async function submitOrder(prevState: OrderState, formData: FormData) {
  const validatedFields = orderSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    phone: formData.get('phone'),
    dessert: formData.get('dessert'),
    details: formData.get('details'),
    date: new Date(formData.get('date') as string),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Failed to submit order. Please check the fields.',
    };
  }

  // In a real application, you would process the data, e.g.,
  // save to a database, send an email, etc.
  console.log('New Order Submitted:', validatedFields.data);
  
  return {
    message: 'Thank you! Your order inquiry has been submitted successfully.',
  };
}
