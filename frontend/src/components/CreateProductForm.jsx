import { useState } from "react";
import { PlusCircle, Upload, Loader } from "lucide-react";
import { useProductStore } from "../stores/useProductStore";

import { categories } from "../lib/categories";

const CreateProductForm = () => {
	const [newProduct, setNewProduct] = useState({
		name: "",
		description: "",
		price: "",
		category: "",
		image: "",
	});

	const { createProduct, loading } = useProductStore();

	const handleSubmit = async (e) => {
		e.preventDefault();
		try {
			await createProduct(newProduct);
			setNewProduct({ name: "", description: "", price: "", category: "", image: "" });
		} catch {
			// console.log("error creating a product");
		}
	};

	const handleImageChange = (e) => {
		const file = e.target.files[0];

		// Check file size (e.g., 5MB limit)
		const MAX_SIZE = 5 * 1024 * 1024; // 5MB in bytes
		if (file && file.size > MAX_SIZE) {
			alert("Image must be smaller than 5MB!");
			return; // Reject the file
		}

		if (file) {
			const reader = new FileReader();

			reader.onloadend = () => {
				setNewProduct({ ...newProduct, image: reader.result });
			};

			reader.readAsDataURL(file); // base64
		}
	};

	return (
		<div
			className='bg-[var(--surface)] shadow-lg rounded-lg p-8 mb-8 max-w-xl mx-auto'
		>
			<h2 className='text-2xl font-semibold mb-6 text-[var(--accent)]'>Create New Product</h2>

			<form onSubmit={handleSubmit} className='space-y-4'>
				<div>
					<label htmlFor='name' className='block text-sm font-medium text-[var(--ink)]'>
						Product Name
					</label>
					<input
						type='text'
						id='name'
						name='name'
						value={newProduct.name}
						onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
						className='mt-1 block w-full bg-[var(--lavender)] border border-[var(--line)] rounded-md shadow-sm py-2
						 px-3 text-[var(--ink)] focus:outline-none focus:ring-2
						focus:ring-[var(--accent)] focus:border-[var(--accent)]'
						required
					/>
				</div>

				<div>
					<label htmlFor='description' className='block text-sm font-medium text-[var(--ink)]'>
						Description
					</label>
					<textarea
						id='description'
						name='description'
						value={newProduct.description}
						onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
						rows='3'
						className='mt-1 block w-full bg-[var(--lavender)] border border-[var(--line)] rounded-md shadow-sm
						 py-2 px-3 text-[var(--ink)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]
						 focus:border-[var(--accent)]'
						required
					/>
				</div>

				<div>
					<label htmlFor='price' className='block text-sm font-medium text-[var(--ink)]'>
						Price
					</label>
					<input
						type='number'
						id='price'
						name='price'
						value={newProduct.price}
						onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
						step='0.01'
						className='mt-1 block w-full bg-[var(--lavender)] border border-[var(--line)] rounded-md shadow-sm
						py-2 px-3 text-[var(--ink)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]
						 focus:border-[var(--accent)]'
						required
					/>
				</div>

				<div>
					<label htmlFor='category' className='block text-sm font-medium text-[var(--ink)]'>
						Category
					</label>
					<select
						id='category'
						name='category'
						value={newProduct.category}
						onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
						className='mt-1 block w-full bg-[var(--lavender)] border border-[var(--line)] rounded-md
						 shadow-sm py-2 px-3 text-[var(--ink)] focus:outline-none
						 focus:ring-2 focus:ring-[var(--accent)] focus:border-[var(--accent)]'
						required
					>
						<option value=''>Select a category</option>
						{categories.map(({ slug, name }) => (
							<option key={slug} value={slug}>
								{name}
							</option>
						))}
					</select>
				</div>

				<div className='mt-1 flex items-center'>
					<input type='file' id='image' className='sr-only' accept='image/*' onChange={handleImageChange} />
					<label
						htmlFor='image'
						className='cursor-pointer bg-[var(--lavender)] py-2 px-3 border border-[var(--line)] rounded-md shadow-sm text-sm leading-4 font-medium text-[var(--ink)] hover:bg-[#dccfdb] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[var(--accent)]'
					>
						<Upload className='h-5 w-5 inline-block mr-2' />
						Upload Image
					</label>
					{newProduct.image && <span className='ml-3 text-sm text-[var(--muted)]'>Image uploaded </span>}
				</div>

				<button
					type='submit'
					className='w-full flex justify-center py-2 px-4 border border-transparent rounded-md
					shadow-sm text-sm font-medium text-[var(--surface)] bg-[var(--ink)] hover:bg-[var(--accent)]
					focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[var(--accent)] disabled:opacity-50'
					disabled={loading}
				>
					{loading ? (
						<>
							<Loader className='mr-2 h-5 w-5 animate-spin' aria-hidden='true' />
							Loading...
						</>
					) : (
						<>
							<PlusCircle className='mr-2 h-5 w-5' />
							Create Product
						</>
					)}
				</button>
			</form>
		</div>
	);
};
export default CreateProductForm;
