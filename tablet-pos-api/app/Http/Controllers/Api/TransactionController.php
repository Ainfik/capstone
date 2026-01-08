<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Menu;
use App\Models\Transaction;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class TransactionController extends Controller
{
    public function index()
    {
        return response()->json(
            Transaction::with('items')->latest()->get()
        );
    }

    public function store(Request $request)
    {
        $request->validate([
            'items' => 'required|array|min:1',
            'items.*.menu_id' => 'required|exists:menus,id',
            'items.*.qty' => 'required|integer|min:1',
        ]);

        return DB::transaction(function () use ($request) {

            $transaction = Transaction::create([
                'user_id' => auth()->id(),
                'total' => 0,
            ]);

            $total = 0;

            foreach ($request->items as $item) {
                $menu = Menu::findOrFail($item['menu_id']);

                $transaction->items()->create([
                    'menu_id' => $menu->id,
                    'qty' => $item['qty'],
                    'price' => $menu->price,
                ]);

                $total += $menu->price * $item['qty'];
            }

            $transaction->update(['total' => $total]);

            return response()->json([
                'message' => 'Transaction success',
                'data' => $transaction->load('items')
            ], 201);
        });
    }
}