"use client"

import { Navbar } from '@/components/layout/Navbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Package, ShoppingBag, Users, TrendingUp, Plus, Upload, MoreHorizontal } from 'lucide-react';
import { Input } from '@/components/ui/input';

const RECENT_ORDERS = [
  { id: '#ORD-9871', customer: 'Ahmed Raza', date: '2024-03-24', total: 'Rs. 15,200', status: 'Processing' },
  { id: '#ORD-9870', customer: 'Sara Khan', date: '2024-03-23', total: 'Rs. 4,500', status: 'Shipped' },
  { id: '#ORD-9869', customer: 'Zain Ali', date: '2024-03-23', total: 'Rs. 8,900', status: 'Delivered' },
  { id: '#ORD-9868', customer: 'Fatima Noor', date: '2024-03-22', total: 'Rs. 12,500', status: 'Delivered' },
];

export default function AdminPage() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <Navbar />
      <main className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <h1 className="font-headline text-4xl font-bold">Admin Dashboard</h1>
            <p className="text-muted-foreground mt-2">Manage your premium store operations</p>
          </div>
          <div className="flex gap-4">
            <Button variant="outline" className="gap-2">
              <Upload className="h-4 w-4" /> Bulk Upload
            </Button>
            <Button className="gap-2 font-bold">
              <Plus className="h-4 w-4" /> Add Product
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            { label: 'Total Revenue', value: 'Rs. 450,200', icon: TrendingUp, color: 'text-primary' },
            { label: 'Active Orders', value: '24', icon: ShoppingBag, color: 'text-accent' },
            { label: 'Total Products', value: '142', icon: Package, color: 'text-blue-500' },
            { label: 'Total Customers', value: '1,204', icon: Users, color: 'text-purple-500' },
          ].map((stat, i) => (
            <Card key={i} className="bg-card border-border">
              <CardContent className="p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                    <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
                  </div>
                  <div className={`p-2 rounded-lg bg-secondary ${stat.color}`}>
                    <stat.icon className="h-6 w-6" />
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2 text-xs text-green-500 font-bold">
                   <span>+12% from last month</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Tabs defaultValue="orders" className="w-full">
          <TabsList className="bg-secondary mb-8">
            <TabsTrigger value="orders" className="px-8 font-bold">Orders Tracking</TabsTrigger>
            <TabsTrigger value="products" className="px-8 font-bold">Inventory Management</TabsTrigger>
            <TabsTrigger value="analytics" className="px-8 font-bold">Sales Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="orders">
            <Card className="bg-card border-border overflow-hidden">
              <CardHeader className="flex flex-row items-center justify-between border-b border-border bg-muted/20">
                <CardTitle className="font-headline">Recent Orders</CardTitle>
                <div className="flex items-center gap-2">
                  <Input placeholder="Search orders..." className="max-w-xs h-9" />
                  <Button variant="outline" size="sm">Filter</Button>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/50 hover:bg-muted/50">
                      <TableHead>Order ID</TableHead>
                      <TableHead>Customer</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Total</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {RECENT_ORDERS.map((order) => (
                      <TableRow key={order.id} className="hover:bg-muted/20">
                        <TableCell className="font-bold">{order.id}</TableCell>
                        <TableCell>{order.customer}</TableCell>
                        <TableCell>{order.date}</TableCell>
                        <TableCell className="font-bold">{order.total}</TableCell>
                        <TableCell>
                          <Badge className={
                            order.status === 'Processing' ? 'bg-accent/20 text-accent border-accent' :
                            order.status === 'Shipped' ? 'bg-blue-500/20 text-blue-500 border-blue-500' :
                            'bg-green-500/20 text-green-500 border-green-500'
                          }>
                            {order.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="products">
            <div className="p-20 text-center border-2 border-dashed rounded-2xl border-border bg-card">
              <Package className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-bold">Inventory Management</h3>
              <p className="text-muted-foreground max-w-sm mx-auto mt-2">Bulk upload system and inventory tracking module is currently being populated with live data.</p>
              <Button className="mt-6 font-bold" variant="outline">Refresh Inventory</Button>
            </div>
          </TabsContent>
          
          <TabsContent value="analytics">
            <div className="p-20 text-center border-2 border-dashed rounded-2xl border-border bg-card">
              <TrendingUp className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-bold">Sales Insights</h3>
              <p className="text-muted-foreground max-w-sm mx-auto mt-2">Advanced analytics dashboard with charts and customer behavior tracking.</p>
              <Button className="mt-6 font-bold" variant="outline">Generate Report</Button>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}