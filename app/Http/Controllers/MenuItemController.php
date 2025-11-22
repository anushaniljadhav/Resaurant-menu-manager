<?php

namespace App\Http\Controllers;

use App\Models\MenuItem;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class MenuItemController extends Controller
{
    /**
     * Display a listing of the menu items.
     */
    public function index(Request $request): JsonResponse
    {
        try {
            $query = MenuItem::with('category');

            // Filter by visibility if requested
            if ($request->query('visible', 'true') !== 'false') {
                $query->visible();
            }

            $items = $query->orderByDesc('is_special')
                          ->orderBy('name')
                          ->get()
                          ->map(function ($item) {
                              // Add category_name for compatibility with frontend
                              $item->category_name = $item->category?->name;
                              return $item;
                          });

            return response()->json($items);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }

    /**
     * Store a newly created menu item in storage.
     */
    public function store(Request $request): JsonResponse
    {
        try {
            $validated = $request->validate([
                'category_id' => 'required|exists:categories,id',
                'name' => 'required|string|max:150',
                'description' => 'nullable|string',
                'price' => 'required|numeric|min:0',
                'is_special' => 'nullable|boolean',
                'is_visible' => 'nullable|boolean',
                'image_url' => 'nullable|string|max:255',
            ]);

            // Set defaults for boolean fields if not provided
            $validated['is_special'] = $validated['is_special'] ?? false;
            $validated['is_visible'] = $validated['is_visible'] ?? true;

            $item = MenuItem::create($validated);
            $item->load('category');
            return response()->json($item, 201);
        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json(['error' => $e->errors()], 422);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }

    /**
     * Display the specified menu item.
     */
    public function show(string $id): JsonResponse
    {
        try {
            $item = MenuItem::with('category')->findOrFail($id);
            return response()->json($item);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Item not found'], 404);
        }
    }

    /**
     * Update the specified menu item in storage.
     */
    public function update(Request $request, string $id): JsonResponse
    {
        try {
            $item = MenuItem::findOrFail($id);
            
            $validated = $request->validate([
                'category_id' => 'required|exists:categories,id',
                'name' => 'required|string|max:150',
                'description' => 'nullable|string',
                'price' => 'required|numeric|min:0',
                'is_special' => 'nullable|boolean',
                'is_visible' => 'nullable|boolean',
                'image_url' => 'nullable|string|max:255',
            ]);

            // Set defaults for boolean fields if not provided
            if (isset($validated['is_special'])) {
                $validated['is_special'] = (bool) $validated['is_special'];
            }
            if (isset($validated['is_visible'])) {
                $validated['is_visible'] = (bool) $validated['is_visible'];
            }

            $item->update($validated);
            $item->load('category');
            return response()->json($item);
        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json(['error' => $e->errors()], 422);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }

    /**
     * Remove the specified menu item from storage.
     */
    public function destroy(string $id): JsonResponse
    {
        try {
            $item = MenuItem::findOrFail($id);
            $item->delete();
            return response()->json(['status' => 'deleted']);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }

    /**
     * Update special status of a menu item.
     */
    public function updateSpecial(Request $request, string $id): JsonResponse
    {
        try {
            $item = MenuItem::findOrFail($id);
            
            $validated = $request->validate([
                'is_special' => 'required|boolean',
            ]);

            $item->update(['is_special' => $validated['is_special']]);
            return response()->json(['status' => 'ok']);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }

    /**
     * Update visibility status of a menu item.
     */
    public function updateVisibility(Request $request, string $id): JsonResponse
    {
        try {
            $item = MenuItem::findOrFail($id);
            
            $validated = $request->validate([
                'is_visible' => 'required|boolean',
            ]);

            $item->update(['is_visible' => $validated['is_visible']]);
            return response()->json(['status' => 'ok']);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }

    /**
     * Get menu items by category.
     */
    public function byCategory(string $categoryId): JsonResponse
    {
        try {
            $items = MenuItem::where('category_id', $categoryId)
                           ->visible()
                           ->orderByDesc('is_special')
                           ->orderBy('name')
                           ->get();

            return response()->json($items);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }
}
