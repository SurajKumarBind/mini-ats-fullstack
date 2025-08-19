import React, { useMemo } from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { moveCandidate } from '../api.js';

const STATUSES = ['Applied','Interview','Offer','Rejected'];

export default function KanbanBoard({ items, onChanged }){
  const columns = useMemo(()=>{
    const map = Object.fromEntries(STATUSES.map(s=>[s, []]));
    items.forEach(it => map[it.status]?.push(it));
    return map;
  }, [items]);

  const onDragEnd = async (result) => {
    const { destination, draggableId } = result;
    if (!destination) return;
    const toStatus = destination.droppableId;
    await moveCandidate(draggableId, toStatus);
    onChanged();
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <DragDropContext onDragEnd={onDragEnd}>
        {STATUSES.map(status => (
          <Droppable droppableId={status} key={status}>
            {(provided) => (
              <div ref={provided.innerRef} {...provided.droppableProps} className="card min-h-[300px]">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="font-semibold">{status}</h2>
                  <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                    {columns[status].length}
                  </span>
                </div>
                <div className="space-y-2">
                  {columns[status].map((c, idx)=> (
                    <Draggable draggableId={c._id} index={idx} key={c._id}>
                      {(p) => (
                        <div ref={p.innerRef} {...p.draggableProps} {...p.dragHandleProps}
                             className="border rounded-lg p-3 bg-white hover:bg-gray-50">
                          <div className="font-medium">{c.name}</div>
                          <div className="text-sm text-gray-500">{c.role}</div>
                          <div className="text-xs text-gray-400">{c.yearsOfExperience} yrs exp</div>
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              </div>
            )}
          </Droppable>
        ))}
      </DragDropContext>
    </div>
  );
}
